import { Room } from "../../game-base/gameObjects/Room";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";

export class Kamer6 extends Room {
    public static readonly Alias: string = "kamer6";

    public constructor() {
        super(Kamer6.Alias);
    }

    public name(): string {
        return "Kamer 6";
    }

    public images(): string[] {
        return ["kamer6"];
    }

    public examine(): TextActionResult {
        return new TextActionResult(["Je staat in een onbekende kamer. Er zit een persoon in de kamer."]);
    }
}
