import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Room } from "../../game-base/gameObjects/Room";

export class kamer4 extends Room {
    public static readonly Alias: string = "kamer4";

    public constructor() {
        super(kamer4.Alias);
    }

    public name(): string {
        return "Kamer 4";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["Je bent in Kamer 4."]);
    }
}
