import { ethers, upgrades } from "hardhat";

async function main() {
  const [deployer, user1, user2] = await ethers.getSigners();

  // Token
  const Token = await ethers.getContractFactory("GovernanceToken");
  const token = await upgrades.deployProxy(Token, []);
  await token.waitForDeployment();

  await token.mint(user1.address, ethers.parseEther("10"));
  await token.mint(user2.address, ethers.parseEther("10"));

  await token.connect(user1).delegate(user1.address);
  await token.connect(user2).delegate(user2.address);

  // Timelock
  const Timelock = await ethers.getContractFactory("TimelockController");
  const timelock = await Timelock.deploy(
    60,
    [],
    ["0x0000000000000000000000000000000000000000"]
  );

  // Governor
  const Governor = await ethers.getContractFactory("MyGovernor");
  const governor = await Governor.deploy(token.target, timelock.target);

  // Treasury
  const Treasury = await ethers.getContractFactory("Treasury");
  const treasury = await upgrades.deployProxy(Treasury, []);

  await treasury.transferOwnership(timelock.target);

  // Roles
  const proposer = await timelock.PROPOSER_ROLE();
  const admin = await timelock.TIMELOCK_ADMIN_ROLE();

  await timelock.grantRole(proposer, governor.target);
  await timelock.revokeRole(admin, deployer.address);

  console.log("DAO deployed successfully");
}

main();
