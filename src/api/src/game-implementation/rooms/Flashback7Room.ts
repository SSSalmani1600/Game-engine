import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Room } from "../../game-base/gameObjects/Room";

export class Flashback7Room extends Room {
    public static readonly Alias: string = "Flashback7";
    public constructor() {
        super(Flashback7Room.Alias);
    }

    public name(): string {
        return "Flashback7";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Welkom in flashback kamer 7",
        ]);
    }

    public images(): string[] {
        return ["Flashback7"];
    }
}
