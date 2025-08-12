const { ethers, getNamedAccounts, deployments } = require("hardhat")

async function main() {
    const { deployer } = await getNamedAccounts()
    const fundMeDeployment = await deployments.get("FundMe")

    const fundMe = await ethers.getContractAt(
        "FundMe",
        fundMeDeployment.address,
        await ethers.getSigner(deployer)
    )

    console.log("Withdrawing from contract...")
    const txResponse = await fundMe.withdraw()
    await txResponse.wait()
    console.log("Withdrawn and got it back!")
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error)
        process.exit(1)
    })
