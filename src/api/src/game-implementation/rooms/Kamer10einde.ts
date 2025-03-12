import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { Room } from "../../game-base/gameObjects/Room";

export class Kamer10Einde extends Room {
    public static readonly Alias: string = "Kamer10Einde";

    public constructor() {
        super(Kamer10Einde.Alias);
        console.log("Kamer10Einde is geladen!");
    }

    public name(): string {
        return "Het Einde";
    }

    public images(): string[] {
        return [
            "Flashback1.png",
            "Flashback2.png",
            "flashback3.png",
            "Flashback4.png",
            "Flashback5.png",
            "Flashback7.png",
            "flashback9.png"
        ];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Je staat in een kamer omringd door herinneringen. De foto's aan de muur vertellen een verhaal... het verhaal van je reis. Dit is het einde, of misschien een nieuw begin."
        ]);
    }

    public actions(): Action[] {
        return [
            new ExamineAction()
        ];
    }
}
