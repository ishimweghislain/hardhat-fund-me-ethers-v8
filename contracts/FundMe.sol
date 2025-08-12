//SPDX-License-Identifier: MIT
pragma solidity ^0.8.8;
//our contract will do the following
//get funds from users
//withdraw funds
//set a minimum funding value in USD
import "./PriceConverter.sol";

error FundMe__NotOwner();

/**
 * @title A contract for crowd funding
 * @author Ghislain Ishimwe
 * @notice This contract is to demo a simple funding contract
 * @dev This implements price feeds as our library
 */

contract FundMe {
    using PriceConverter for uint256;

    uint256 public constant MINIMUM_USD = 50 * 1e18;

    mapping(address => uint256) public s_addressToAmountFunded;
    address[] public s_funders;
    address public immutable i_owner;

    AggregatorV3Interface public s_priceFeed;

    constructor(address priceFeedAddress) {
        i_owner = msg.sender;
        s_priceFeed = AggregatorV3Interface(priceFeedAddress);
    }

    function fund() public payable {
        require(
            msg.value.getConversionRate(s_priceFeed) >= MINIMUM_USD,
            "Didn't send enough funds"
        );
        s_funders.push(msg.sender);
        s_addressToAmountFunded[msg.sender] = msg.value;
    }

    function withdraw() public onlyOwner {
        for (
            uint256 funderIndex = 0;
            funderIndex < s_funders.length;
            funderIndex++
        ) {
            address funder = s_funders[funderIndex];
            s_addressToAmountFunded[funder] = 0;
        }

        //reset the array
        s_funders = new address[](0);
        // //withdraw the funds
        // //there are 3 ways to withdraw the funds

        // //transfer : its the simplest and make sense
        // payable(msg.sender).transfer(address(this).balance);

        // //send(it won't revert the transacation when it fails un;ess u add that 2nd line t return a bool)
        // bool sendSuccess = payable(msg.sender).send(address(this).balance);
        // require(sendSuccess, "Send Failed");

        //call
        (bool callSuccess, ) = payable(msg.sender).call{
            value: address(this).balance
        }("");
        require(callSuccess, "Call failed");
    }

    function cheaperWithdraw() public payable onlyOwner {
        address[] memory funders = s_funders; //copy storage to memory
        for (uint256 funderIndex = 0; funderIndex < funders.length; funderIndex++) {
            address funder = funders[funderIndex];
            s_addressToAmountFunded[funder] = 0;
        }


        s_funders = new address[](0);
        (bool success, ) = i_owner.call{
            value: address(this).balance
        }("");
        require(success);
    }

    modifier onlyOwner() {
        //for more gas optimization we can use if instead of require
        //  require(msg.sender == i_owner, "Sender is not owner");
        if (msg.sender != i_owner) {
            revert FundMe__NotOwner();
        }
        _;
    }

    //what happens if someone sends this contract ETH without calling the fund function

    //we have 2 special functions
    //receive
    //fallback
}
