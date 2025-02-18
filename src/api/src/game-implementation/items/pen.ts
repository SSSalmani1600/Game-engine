import { Item } from "../../game-base/gameObjects/Item";

export class PenItem extends Item {
    public static readonly Alias: string = "Pen";

    public constructor() {
        super(PenItem.Alias);
    }

    public name(): string { 
        return "Pen";
    }
}
