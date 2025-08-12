const { ethers, getNamedAccounts, deployments } = require("hardhat")

async function main() {
    const { deployer } = await getNamedAccounts()
    const fundMeDeployment = await deployments.get("FundMe")

    const fundMe = await ethers.getContractAt(
        "FundMe",
        fundMeDeployment.address,
        await ethers.getSigner(deployer)
    )

    console.log("Funding contract...")
    const txResponse = await fundMe.fund({
        value: ethers.parseEther("0.1"),
    })

    await txResponse.wait()
    console.log("Funded!")
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error)
        process.exit(1)
    })
