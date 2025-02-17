import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Room } from "../../game-base/gameObjects/Room";
import { Action } from "../../game-base/actions/Action";
import { SimpleAction } from "../../game-base/actions/SimpleAction";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";

export class FlashbackRoom2 extends Room {
    public static readonly Alias: string = "Flashback_2";

    public constructor() {
        super(FlashbackRoom2.Alias);
    }
    public name(): string {
        return "FlashBack Lifestory-2";
    }
    public images(): string[] {
        return ["Flashback2_1"];
    }
    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Ik herinner me die beslissing nog alsof het gisteren was.",
            "Een deal onder druk, een wanhopige poging om het faillissement af te wenden.",
            "De handdruk—koud, zakelijk, maar vol van iets wat ik niet kon plaatsen.",
            "De persoon tegenover me was slechts een schaduw, nauwelijks zichtbaar, maar ik wist dat ik hem niet vertrouwde.",
            "Had ik geen keuze? Of had ik gewoon de verkeerde keuze gemaakt?",
        ]);
    }
    public actions(): Action[] {
        return [new SimpleAction("Doorgaan", "doorgaan ")];
    }
    // public actions(): Action[] {
    //     return [
    //         new ExamineAction(),
    //     ];
    // }
}
