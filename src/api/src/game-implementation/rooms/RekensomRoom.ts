import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Room } from "../../game-base/gameObjects/Room";

export class RekensomRoom extends Room {
    public static readonly Alias: string = "rekensom";
    public constructor() {
        super(RekensomRoom.Alias);
    }

    public name(): string {
        return "Rekensom";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Welkom in de rekensom kamer",
        ]);
    }

    public images(): string[] {
        return ["rekensom"];
    }
}
