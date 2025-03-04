import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Room } from "../../game-base/gameObjects/Room";

export class RekensomRoom extends Room {
    public static readonly Alias: string = "RekensomRoom";

    public constructor() {
        super(RekensomRoom.Alias);
    }

    public name(): string {
        return "RekensomRoom";
    }

    public images(): string[] {
        return ["rekensomroom"];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Welkom in de rekenkamer!",
        ]);
    }
}
