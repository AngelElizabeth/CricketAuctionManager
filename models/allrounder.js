import { Player } from "./player.js";

export class AllRounder extends Player {
    constructor(id, name, age, basePrice) {
        super(id, name, age, "AllRounder", basePrice);
    }
}