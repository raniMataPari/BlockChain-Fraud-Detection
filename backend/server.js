const express = require('express');
const { Web3 } = require('web3');
const axios = require('axios');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

// 1. Ganache Connection
const web3 = new Web3("http://127.0.0.1:8545");

// 2. Smart Contract Config (Replace after deployment)
const CONTRACT_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE"; 
const CONTRACT_ABI = [
	{
		"inputs": [
			{"internalType": "address", "name": "_user", "type": "address"},
			{"internalType": "uint256", "name": "_amount", "type": "uint256"},
			{"internalType": "uint256", "name": "_score", "type": "uint256"},
			{"internalType": "string", "name": "_status", "type": "string"}
		],
		"name": "logFraud",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	}
];

app.post('/process-transaction', async (req, res) => {
    console.log("------------------------------------");
    console.log("📩 Step 1: Processing Transaction Request...");
    const { from, to, value, gas } = req.body;
    
    try {
        const accounts = await web3.eth.getAccounts();
        const nonce = await web3.eth.getTransactionCount(from || accounts[0]);

        // 🧠 Step 2: AI ML Prediction
        console.log("🧠 Step 2: Requesting AI Score from Flask...");
        const mlRes = await axios.post('http://127.0.0.1:5001/predict', {
            value: parseFloat(value),
            gas: parseInt(gas),
            delta: Math.floor(Math.random() * 100),
            nonce: Number(nonce)
        });

        const { probability, status } = mlRes.data;
        const result = { from, to, value, probability, status, timestamp: Date.now() };
        
        console.log(`✅ AI Analysis: ${status} (${probability}%)`);

        // ⛓️ Step 3: Blockchain Audit (ONLY if Fraud is detected)
        if (status === "FRAUD" && CONTRACT_ADDRESS !== "YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE") {
            console.log("🚨 FRAUD DETECTED! Writing to Immutable Ledger...");
            try {
                const contract = new web3.eth.Contract(CONTRACT_ABI, CONTRACT_ADDRESS);
                // Logging fraud details to Ganache
                await contract.methods.logFraud(
                    from || accounts[0], 
                    web3.utils.toWei(value.toString(), 'ether'), 
                    Math.floor(probability), 
                    status
                ).send({ from: accounts[0], gas: 500000 });
                console.log("🔒 Blockchain Audit Log Success.");
            } catch (auditErr) {
                console.log("⚠️ Audit Log Failed (Check Contract Address):", auditErr.message);
            }
        }

        // 📡 Step 4: Live Dashboard Update
        io.emit('new-tx', result);
        res.json(result);

    } catch (err) {
        console.error("❌ BACKEND ERROR:", err.message);
        res.status(500).json({ error: err.message });
    }
});

server.listen(5000, () => {
    console.log("🚀 Secure Backend running on http://127.0.0.1:5000");
});