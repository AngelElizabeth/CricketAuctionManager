import { Player } from "./player.js";

export class Bowler extends Player {
    constructor(id, name, age, basePrice) {
        super(id, name, age, "Bowler", basePrice);
    }
}