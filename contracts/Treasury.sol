// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";

contract Treasury is Initializable, OwnableUpgradeable {
    event FundsTransferred(address indexed to, uint256 amount);

    function initialize() public initializer {
        __Ownable_init();
    }

    receive() external payable {}

    function transferFunds(address payable to, uint256 amount)
        external
        onlyOwner
    {
        require(address(this).balance >= amount, "Insufficient funds");
        (bool success, ) = to.call{value: amount}("");
        require(success, "Transfer failed");
        emit FundsTransferred(to, amount);
    }
}
