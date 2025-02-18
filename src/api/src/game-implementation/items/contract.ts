import { Item } from "../../game-base/gameObjects/Item";

export class ContractItem extends Item {
    public static readonly Alias: string = "contract";

    public constructor() {
        super(ContractItem.Alias);
    }

    public name(): string { 
        return "Contract";
    }
}
