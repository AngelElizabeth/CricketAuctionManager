import fs from "fs";
import { Batsman } from "../models/batsman.js";
import { Bowler } from "../models/bowler.js";
import { AllRounder } from "../models/allrounder.js";
import { Team } from "../models/team.js";

export class AuctionUtils {

    // Load players from JSON
    static loadPlayers() {
        const data = JSON.parse(
            fs.readFileSync("./models/testdata.json", "utf-8")
        );

        return data.players.map(player => {

            switch (player.role) {

                case "Batsman":
                    return new Batsman(
                        player.id,
                        player.name,
                        player.age,
                        player.basePrice
                    );

                case "Bowler":
                    return new Bowler(
                        player.id,
                        player.name,
                        player.age,
                        player.basePrice
                    );

                case "AllRounder":
                    return new AllRounder(
                        player.id,
                        player.name,
                        player.age,
                        player.basePrice
                    );

                default:
                    return null;
            }

        });
    }

    // Load teams from JSON
    static loadTeams() {

        const data = JSON.parse(
            fs.readFileSync("./models/testdata.json", "utf-8")
        );

        return data.teams.map(team =>
            new Team(team.id, team.teamName)
        );

    }

    // Conduct Auction
    static conductAuction(players, teams) {

        let teamIndex = 0;

        players.forEach(player => {

            player.soldPrice =
                player.basePrice + Math.floor(Math.random() * 100);

            player.team = teams[teamIndex].teamName;

            teams[teamIndex].addPlayer(player);

            teamIndex = (teamIndex + 1) % teams.length;

        });

    }

    // Display Result
    static displayAuctionResult(teams) {

        console.log("\n========== AUCTION RESULT ==========\n");

        teams.forEach(team => {

            console.log(`Team : ${team.teamName}`);
            console.log("-------------------------------");

            team.players.forEach(player => {

                console.log(
                    `${player.id} | ${player.name} | ${player.role} | Base: ${player.basePrice} | Sold: ${player.soldPrice}`
                );

            });

            console.log("");

        });

    }

}