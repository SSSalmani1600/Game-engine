import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Character } from "../../game-base/gameObjects/Character";

export class Rekenbord extends Character {
    public static readonly Alias: string = "Rekenbord";

    public constructor() {
        super(Rekenbord.Alias);
    }

    public name(): string {
        return "Reken Bord";
    }

    public talk(_choiceId?: number): ActionResult | undefined {
        throw new Error("Method not implemented.");
    }
}
