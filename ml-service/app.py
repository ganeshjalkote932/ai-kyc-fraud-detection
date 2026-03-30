from flask import Flask, request, jsonify
from flask_cors import CORS
import torch
import torch.nn as nn
import numpy as np
import cv2
from PIL import Image
import io
import tensorflow as tf

app = Flask(__name__)
CORS(app)

# Load TFLite model for classification
interpreter = tf.lite.Interpreter(model_path='../Infosys_AI_KYC_Compliance/trained models/kyc_classifier.tflite')
interpreter.allocate_tensors()
input_details = interpreter.get_input_details()
output_details = interpreter.get_output_details()

# Load HOG features
aadhaar_hog = np.load('../Infosys_AI_KYC_Compliance/trained models/aadhaar_master_hog.npy')
pan_hog = np.load('../Infosys_AI_KYC_Compliance/trained models/pan_master_hog.npy')
passport_hog = np.load('../Infosys_AI_KYC_Compliance/trained models/passport_master_hog.npy')

# GNN Model Architecture (matching the trained models)
class GNNConv(nn.Module):
    def __init__(self, in_channels, out_channels):
        super(GNNConv, self).__init__()
        self.lin = nn.Linear(in_channels, out_channels)
        self.bias = nn.Parameter(torch.zeros(out_channels))
        
    def forward(self, x):
        return self.lin(x) + self.bias

class GNNModel(nn.Module):
    def __init__(self):
        super(GNNModel, self).__init__()
        self.conv1 = GNNConv(128, 64)
        self.conv2 = GNNConv(64, 1)
        
    def forward(self, x):
        x = torch.relu(self.conv1(x))
        x = torch.sigmoid(self.conv2(x))
        return x

# Load GNN models
try:
    aadhaar_gnn = GNNModel()
    aadhaar_gnn.load_state_dict(torch.load('../Infosys_AI_KYC_Compliance/trained models/aadhaar_gnn_model.pth', map_location='cpu'))
    aadhaar_gnn.eval()

    pan_gnn = GNNModel()
    pan_gnn.load_state_dict(torch.load('../Infosys_AI_KYC_Compliance/trained models/pan_gnn_model.pth', map_location='cpu'))
    pan_gnn.eval()

    passport_gnn = GNNModel()
    passport_gnn.load_state_dict(torch.load('../Infosys_AI_KYC_Compliance/trained models/passport_gnn_model.pth', map_location='cpu'))
    passport_gnn.eval()
    print("✓ GNN models loaded successfully")
except Exception as e:
    print(f"✗ Error loading GNN models: {e}")
    print("Continuing without GNN models...")

def extract_hog_features(image):
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    resized = cv2.resize(gray, (128, 128))
    hog = cv2.HOGDescriptor()
    features = hog.compute(resized)
    return features.flatten()

def classify_document(image):
    img = cv2.resize(image, (224, 224))
    img = img.astype(np.float32) / 255.0
    img = np.expand_dims(img, axis=0)
    
    interpreter.set_tensor(input_details[0]['index'], img)
    interpreter.invoke()
    output = interpreter.get_tensor(output_details[0]['index'])
    
    class_idx = np.argmax(output[0])
    classes = ['aadhaar', 'pan', 'passport']
    return classes[class_idx], float(output[0][class_idx])

def verify_document(image, doc_type):
    hog_features = extract_hog_features(image)
    
    if doc_type == 'aadhaar':
        master_hog = aadhaar_hog
        gnn_model = aadhaar_gnn
    elif doc_type == 'pan':
        master_hog = pan_hog
        gnn_model = pan_gnn
    else:
        master_hog = passport_hog
        gnn_model = passport_gnn
    
    # Compare with master HOG
    similarity = np.dot(hog_features[:len(master_hog)], master_hog) / (np.linalg.norm(hog_features[:len(master_hog)]) * np.linalg.norm(master_hog))
    
    # GNN fraud detection
    features_tensor = torch.FloatTensor(hog_features[:128]).unsqueeze(0)
    with torch.no_grad():
        fraud_score = gnn_model(features_tensor).item()
    
    return similarity, fraud_score

@app.route('/verify', methods=['POST'])
def verify():
    try:
        file = request.files['file']
        doc_type = request.form.get('document_type', '').lower()
        
        image_bytes = file.read()
        nparr = np.frombuffer(image_bytes, np.uint8)
        image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        # Classify document
        detected_type, confidence = classify_document(image)
        
        # Verify if detected type matches claimed type
        type_match = detected_type == doc_type
        
        # Fraud detection
        similarity, fraud_score = verify_document(image, doc_type if type_match else detected_type)
        
        fraud_detected = fraud_score > 0.5 or similarity < 0.6 or not type_match
        
        return jsonify({
            'success': True,
            'detectedType': detected_type,
            'claimedType': doc_type,
            'typeMatch': type_match,
            'confidence': float(confidence),
            'similarity': float(similarity),
            'fraudScore': float(fraud_score),
            'fraudDetected': fraud_detected,
            'status': 'rejected' if fraud_detected else 'verified'
        })
    
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'healthy'})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)
