============================================================
🛡️ AI-BLOCKCHAIN FRAUD DETECTION SYSTEM - COMPLETE GUIDE
============================================================

1. PROJECT OVERVIEW
-------------------
This system monitors Ethereum (Ganache) transactions using a 
Python-based Machine Learning API. It classifies transactions 
into SAFE, SUSPICIOUS, or FRAUD based on value and gas patterns.

2. SYSTEM REQUIREMENTS (Prerequisites)
--------------------------------------
- Node.js (Latest LTS version)
- Python 3.8 or higher
- Ganache (Desktop or CLI)

3. INSTALLATION & SETUP (Follow this Order)
--------------------------------------------

STEP 1: START LOCAL BLOCKCHAIN (GANACHE)
- Open Ganache UI or run 'ganache' in your terminal.
- Important: Ensure the RPC Server is: http://127.0.0.1:8545
- Keep this window open at all times.

STEP 2: SETUP AI MODEL (PYTHON)
- Open a terminal in the 'ml-model' folder.
- Run the following command to install Python libraries:
  pip install flask flask-cors requests
- Start the API:
  python app.py
- (The AI model will listen on Port 5001)

STEP 3: SETUP BACKEND (NODE.JS)
- Open a terminal in the 'backend' folder.
- Run: npm install
- Run: node server.js
- (The Backend will listen on Port 5000)

STEP 4: SETUP FRONTEND (REACT)
- Open a terminal in the 'frontend' folder.
- Run: npm install
- Run: npm start
- (The Dashboard will open automatically at http://localhost:3000)

4. HOW TO TEST (SIMULATION)
---------------------------
1. Go to your Ganache window and copy any "Available Account" address.
2. Open the React Dashboard (localhost:3000).
3. Paste the address into the "RECIPIENT ADDRESS" field.
4. TEST SAFE: Enter Amount = 0.5 ETH -> Click Proceed.
   (Result: Status = SAFE, Chart = Green)
5. TEST FRAUD: Enter Amount = 500 ETH -> Click Proceed.
   (Result: Status = FRAUD, Alert = Red Warning)

5. TROUBLESHOOTING
------------------
- Error 500: Check if the Python script (Port 5001) is running.
- ECONNREFUSED: Ensure Ganache is running on Port 8545.
- Chart not showing: Ensure you have run 'npm install recharts' in the frontend.

============================================================
Developed as a Hybrid Blockchain-AI Security Research Project.
============================================================