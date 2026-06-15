const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await hre.ethers.provider.getBalance(deployer.address)).toString());

  const PAYO = await hre.ethers.getContractFactory("PAYO");
  const payo = await PAYO.deploy(deployer.address);

  await payo.waitForDeployment();

  console.log("PAYO deployed to:", await payo.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

