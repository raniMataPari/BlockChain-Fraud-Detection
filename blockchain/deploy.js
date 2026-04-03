const { Web3 } = require('web3');
const fs = require('fs');
const solc = require('solc');

const web3 = new Web3("http://127.0.0.1:8545");

const source = fs.readFileSync('./contracts/FraudAudit.sol', 'utf8');
const input = {
    language: 'Solidity',
    sources: { 'FraudAudit.sol': { content: source } },
    settings: { outputSelection: { '*': { '*': ['*'] } } }
};

const tempFile = JSON.parse(solc.compile(JSON.stringify(input)));
const contractFile = tempFile.contracts['FraudAudit.sol']['FraudAudit'];

const deploy = async () => {
    const accounts = await web3.eth.getAccounts();
    const result = await new web3.eth.Contract(contractFile.abi)
        .deploy({ data: contractFile.evm.bytecode.object })
        .send({ from: accounts[0], gas: '1000000' });
    
    console.log("✅ Contract Deployed at:", result.options.address);
    // Copy this address and put it in your Backend!
};
deploy();