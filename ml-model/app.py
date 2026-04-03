from flask import Flask, request, jsonify
from flask_cors import CORS
import sys

app = Flask(__name__)
CORS(app) # Allows Node.js (5000) to talk to Python (5001)

def mock_predict(val, gas):
    """
    Improved Logic for Practical Fraud Detection:
    - Normal transactions (0-10 ETH) -> SAFE
    - High value (50-100 ETH) -> SUSPICIOUS
    - Extreme value (>100 ETH) -> FRAUD
    """
    # Base score from Gas
    score = (gas / 100000) * 10 
    
    # Value-based logic (Sensitivity badha di gayi hai)
    if val > 100:
        # Agar 100 ETH se zyada hai, toh score ko seedha 80+ le jao
        score += 70 + (val / 100)
    elif val > 10:
        # 10 se 100 ke beech Suspicious range
        score += 35 + (val / 2)
    else:
        # Small amounts are mostly safe
        score += (val * 2)

    # Probability ko 10% se 99% ke beech restrict karna
    probability = min(max(score, 10), 99) 
    
    # --- Final Status Assignment ---
    if probability >= 75: 
        status = "FRAUD"
    elif probability >= 40: 
        status = "SUSPICIOUS"
    else: 
        status = "SAFE"
    
    return float(probability), status

@app.route('/predict', methods=['POST'])
def predict():
    print("\n📥 --- NEW PREDICTION REQUEST ---", file=sys.stderr)
    try:
        data = request.json
        val = float(data.get('value', 0))
        gas = int(data.get('gas', 0))
        
        print(f"   Analyzing TX: Value={val} ETH, Gas={gas}", file=sys.stderr)
        
        prob, status = mock_predict(val, gas)
        
        print(f"   ✅ RESULT: {status} ({prob}%)", file=sys.stderr)
        return jsonify({"probability": prob, "status": status})
    except Exception as e:
        print(f"   ❌ ERROR: {str(e)}", file=sys.stderr)
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    print("🚀 Python ML Model API Running on http://127.0.0.1:5001", file=sys.stderr)
    app.run(host='127.0.0.1', port=5001, debug=True)