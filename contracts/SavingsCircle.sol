// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC20 {
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
    function transfer(address recipient, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

/**
 * @title SavingsCircle
 * @notice Production-grade Savings Circle Smart Contract for Base Sepolia Testnet.
 * Supports transparent contribution tracking, automatic & custom locked payout orders, and automated round execution.
 */
contract SavingsCircle {
    IERC20 public immutable usdcToken;

    enum PayoutMode { Automatic, Custom }
    enum CircleStatus { PendingMembers, Active, Completed }

    struct Circle {
        uint256 id;
        string name;
        string description;
        uint256 savingsGoal;
        uint256 contributionAmount; // USDC amount per round (6 decimals)
        uint256 frequencyDays;
        uint256 maxMembers;
        uint256 currentRound;
        uint256 totalRounds;
        PayoutMode payoutMode;
        CircleStatus status;
        address creator;
        address[] members;
        address[] payoutOrder; // Cryptographically locked payout order once started
        uint256 createdAt;
    }

    uint256 public nextCircleId = 1;
    mapping(uint256 => Circle) public circles;
    
    // circleId => round => memberAddress => hasPaid
    mapping(uint256 => mapping(uint256 => mapping(address => bool))) public hasContributed;
    // circleId => round => roundPaidCount
    mapping(uint256 => mapping(uint256 => uint256)) public roundContributionCount;

    // Events
    event CircleCreated(uint256 indexed circleId, string name, address indexed creator, uint256 contributionAmount, PayoutMode payoutMode);
    event MemberJoined(uint256 indexed circleId, address indexed member, uint256 totalMembers);
    event CircleStarted(uint256 indexed circleId, address[] payoutOrder);
    event ContributionMade(uint256 indexed circleId, uint256 indexed round, address indexed member, uint256 amount);
    event PayoutExecuted(uint256 indexed circleId, uint256 indexed round, address indexed recipient, uint256 totalPayout);
    event CircleCompleted(uint256 indexed circleId);

    constructor(address _usdcToken) {
        require(_usdcToken != address(0), "Invalid USDC address");
        usdcToken = IERC20(_usdcToken);
    }

    /**
     * @notice Create a new savings circle
     */
    function createCircle(
        string memory _name,
        string memory _description,
        uint256 _savingsGoal,
        uint256 _contributionAmount,
        uint256 _frequencyDays,
        uint256 _maxMembers,
        PayoutMode _payoutMode,
        address[] memory _customPayoutOrder
    ) external returns (uint256) {
        require(_maxMembers >= 2, "Minimum 2 members");
        require(_contributionAmount > 0, "Contribution must be > 0");

        uint256 circleId = nextCircleId++;
        Circle storage c = circles[circleId];
        c.id = circleId;
        c.name = _name;
        c.description = _description;
        c.savingsGoal = _savingsGoal;
        c.contributionAmount = _contributionAmount;
        c.frequencyDays = _frequencyDays;
        c.maxMembers = _maxMembers;
        c.currentRound = 1;
        c.totalRounds = _maxMembers;
        c.payoutMode = _payoutMode;
        c.status = CircleStatus.PendingMembers;
        c.creator = msg.sender;
        c.createdAt = block.timestamp;

        // Creator automatically joins as member #1
        c.members.push(msg.sender);

        if (_payoutMode == PayoutMode.Custom && _customPayoutOrder.length > 0) {
            c.payoutOrder = _customPayoutOrder;
        }

        emit CircleCreated(circleId, _name, msg.sender, _contributionAmount, _payoutMode);
        emit MemberJoined(circleId, msg.sender, 1);

        return circleId;
    }

    /**
     * @notice Join an existing savings circle before it starts
     */
    function joinCircle(uint256 _circleId) external {
        Circle storage c = circles[_circleId];
        require(c.status == CircleStatus.PendingMembers, "Circle not accepting members");
        require(c.members.length < c.maxMembers, "Circle is full");

        for (uint256 i = 0; i < c.members.length; i++) {
            require(c.members[i] != msg.sender, "Already a member");
        }

        c.members.push(msg.sender);
        emit MemberJoined(_circleId, msg.sender, c.members.length);

        // Auto-start circle when full
        if (c.members.length == c.maxMembers) {
            _startCircleInternal(_circleId);
        }
    }

    /**
     * @notice Locks payout order and transitions circle status to Active
     */
    function _startCircleInternal(uint256 _circleId) internal {
        Circle storage c = circles[_circleId];
        c.status = CircleStatus.Active;

        // Finalize payout order
        if (c.payoutMode == PayoutMode.Automatic || c.payoutOrder.length != c.maxMembers) {
            c.payoutOrder = c.members; // Sequential join order: 1 -> 2 -> 3...
        }

        emit CircleStarted(_circleId, c.payoutOrder);
    }

    /**
     * @notice Contribute USDC for the current round
     */
    function contribute(uint256 _circleId) external {
        Circle storage c = circles[_circleId];
        require(c.status == CircleStatus.Active, "Circle is not active");
        require(!hasContributed[_circleId][c.currentRound][msg.sender], "Already contributed for this round");

        // Verify member status
        bool isMember = false;
        for (uint256 i = 0; i < c.members.length; i++) {
            if (c.members[i] == msg.sender) {
                isMember = true;
                break;
            }
        }
        require(isMember, "Not a circle member");

        // Transfer USDC from contributor to smart contract
        require(usdcToken.transferFrom(msg.sender, address(this), c.contributionAmount), "USDC transfer failed");

        hasContributed[_circleId][c.currentRound][msg.sender] = true;
        roundContributionCount[_circleId][c.currentRound]++;

        emit ContributionMade(_circleId, c.currentRound, msg.sender, c.contributionAmount);

        // Check if all members contributed -> execute payout automatically
        if (roundContributionCount[_circleId][c.currentRound] == c.members.length) {
            _executePayoutInternal(_circleId);
        }
    }

    /**
     * @notice Internal payout execution to locked recipient of current round
     */
    function _executePayoutInternal(uint256 _circleId) internal {
        Circle storage c = circles[_circleId];
        require(c.status == CircleStatus.Active, "Circle not active");

        uint256 recipientIndex = c.currentRound - 1;
        require(recipientIndex < c.payoutOrder.length, "Invalid recipient index");
        address recipient = c.payoutOrder[recipientIndex];

        uint256 totalPool = c.contributionAmount * c.members.length;

        // Transfer pooled funds to current round recipient
        require(usdcToken.transfer(recipient, totalPool), "Payout transfer failed");

        emit PayoutExecuted(_circleId, c.currentRound, recipient, totalPool);

        // Advance round or complete circle
        if (c.currentRound < c.totalRounds) {
            c.currentRound++;
        } else {
            c.status = CircleStatus.Completed;
            emit CircleCompleted(_circleId);
        }
    }

    /**
     * @notice Manual trigger to claim payout if all contributions are in
     */
    function claimPayout(uint256 _circleId) external {
        Circle storage c = circles[_circleId];
        require(c.status == CircleStatus.Active, "Circle not active");
        require(roundContributionCount[_circleId][c.currentRound] == c.members.length, "Not all contributions received yet");

        _executePayoutInternal(_circleId);
    }

    // View Functions
    function getCircle(uint256 _circleId) external view returns (Circle memory) {
        return circles[_circleId];
    }

    function getMembers(uint256 _circleId) external view returns (address[] memory) {
        return circles[_circleId].members;
    }

    function getPayoutOrder(uint256 _circleId) external view returns (address[] memory) {
        return circles[_circleId].payoutOrder;
    }

    function isRoundComplete(uint256 _circleId, uint256 _round) external view returns (bool) {
        return roundContributionCount[_circleId][_round] == circles[_circleId].members.length;
    }
}
