import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Room } from "../../game-base/gameObjects/Room";

export class FlashbackRoom extends Room {
    public static readonly Alias: string = "FlashbackRoom";

    public constructor() {
        super(FlashbackRoom.Alias);
    }

    public name(): string {
        return "FlashbackRoom";
    }

    public images(): string[] {
        return ["FlashbackRoom"];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Beelden flitsen voor mijn ogen, onsamenhangend maar beklemmend. Een luxueus kantoor, mijn naam gegraveerd op de deur. Geschreeuw—mijn zakenpartner, zijn gezicht vertrokken van woede. Mijn hand, trillend, een pen die over papier glijdt. Een contract. Mijn handtekening. Waarom voelt het alsof ik iets onomkeerbaars heb gedaan? Alsof ik iets belangrijks ben kwijtgeraakt… maar wat?",
        ]);
    }
}
