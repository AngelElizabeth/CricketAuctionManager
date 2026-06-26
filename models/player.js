export class Player {
    constructor(id, name, age, role, basePrice) {

        if (age < 18) {
            throw new Error("Player age must be greater than or equal to 18");
        }

        this.id = id;
        this.name = name.toUpperCase();
        this.age = age;
        this.role = role;
        this.basePrice = basePrice;
        this.soldPrice = 0;
        this.team = null;
    }
}