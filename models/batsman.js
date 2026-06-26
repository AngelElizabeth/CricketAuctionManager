import { Player } from "./player.js";

export class Batsman extends Player {
    constructor(id, name, age, basePrice) {
        super(id, name, age, "Batsman", basePrice);
    }
}