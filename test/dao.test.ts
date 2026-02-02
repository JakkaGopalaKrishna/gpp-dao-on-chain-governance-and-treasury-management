import { expect } from "chai";
import { time } from "@nomicfoundation/hardhat-network-helpers";
const TreasuryV2 = await ethers.getContractFactory("TreasuryV2");
await upgrades.upgradeProxy(treasury.target, TreasuryV2);

expect(await treasury.version()).to.equal("v2");
