// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract TransactionRegistry {
    struct FraudRecord {
        address sender;
        address receiver;
        uint256 amount;
        uint256 timestamp;
        uint256 fraudScore;
        string status;
    }

    FraudRecord[] public records;

    event FraudFlagged(address indexed sender, uint256 score);

    function recordTransaction(address _to, uint256 _amount, uint256 _score, string memory _status) public {
        records.push(FraudRecord(msg.sender, _to, _amount, block.timestamp, _score, _status));
        if (_score > 70) {
            emit FraudFlagged(msg.sender, _score);
        }
    }

    function getRecords() public view returns (FraudRecord[] memory) {
        return records;
    }
}