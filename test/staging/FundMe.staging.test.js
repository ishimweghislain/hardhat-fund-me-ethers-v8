const { assert } = require("chai")
const { network, ethers, getNamedAccounts, deployments } = require("hardhat")
const { developmentChains } = require("../../helper-hardhat-config")

developmentChains.includes(network.name)
    ? describe.skip
    : describe("FundMe Staging Tests", function () {
          let deployer
          let fundMe
          const sendValue = ethers.parseEther("0.1")

          beforeEach(async () => {
              deployer = (await getNamedAccounts()).deployer
              const fundMeDeployment = await deployments.get("FundMe")
              fundMe = await ethers.getContractAt(
                  "FundMe",
                  fundMeDeployment.address,
                  await ethers.getSigner(deployer)
              )
          })

          it("allows people to fund and withdraw", async function () {
              const fundTxResponse = await fundMe.fund({ value: sendValue })
              await fundTxResponse.wait()

              const withdrawTxResponse = await fundMe.withdraw()
              await withdrawTxResponse.wait()

              const endingFundMeBalance = await ethers.provider.getBalance(
                  fundMe.target // in ethers v6 `.address` is now `.target`
              )

              console.log(
                  `${endingFundMeBalance.toString()} should equal 0, running assert equal...`
              )
              assert.equal(endingFundMeBalance.toString(), "0")
          })
      })
