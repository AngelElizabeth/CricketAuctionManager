import { AuctionUtils } from "./utils/auctionUtils.js";

console.log("=================================");
console.log("   CRICKET AUCTION MANAGER");
console.log("=================================");

try {
    // Load players and teams
    const players = AuctionUtils.loadPlayers();
    const teams = AuctionUtils.loadTeams();

    // Conduct Auction
    AuctionUtils.conductAuction(players, teams);

    // Display Result
    AuctionUtils.displayAuctionResult(teams);

    console.log("=================================");
    console.log("Auction Completed Successfully!");
    console.log("=================================");

} catch (error) {
    console.error("Error:", error.message);
}