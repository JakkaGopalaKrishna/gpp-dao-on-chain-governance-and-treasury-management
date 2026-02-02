// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./Treasury.sol";

contract TreasuryV2 is Treasury {
    function version() external pure returns (string memory) {
        return "v2";
    }
}
