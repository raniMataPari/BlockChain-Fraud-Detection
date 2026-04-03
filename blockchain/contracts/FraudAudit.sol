// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract FraudAudit {
    struct Record {
        address user;
        uint256 amount;
        uint256 score;
        string status;
        uint256 timestamp;
    }

    Record[] public fraudRecords;

    function logFraud(address _user, uint256 _amount, uint256 _score, string memory _status) public {
        fraudRecords.push(Record(_user, _amount, _score, _status, block.timestamp));
    }

    function getHistory() public view returns (Record[] memory) {
        return fraudRecords;
    }
}