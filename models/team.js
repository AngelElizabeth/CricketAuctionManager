export class Team {
    constructor(id, teamName) {
        this.id = id;
        this.teamName = teamName;
        this.players = [];
    }

    addPlayer(player) {
        this.players.push(player);
    }
}