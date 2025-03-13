import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PlayerSession } from "../types";

export class Muur extends Item implements Examine {
    public static readonly Alias: string = "Muur";

    public constructor() {
        super(Muur.Alias);
    }

    public name(): string {
        return "muur";
    }

    public examine(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();
        playerSession.viewedWall = true;
        return new TextActionResult([
            "Je ziet een foto van jezelf, je ziet er heel rijk uit, en hebt een luxueuze omgeving om je heen. Maar de blik in je ogen verraadt iets diepers – de herinneringen aan het <strong>verlies</strong>, de <strong>strijd</strong> en de <strong>verleiding</strong> die je hebt doorstaan om hier te komen.",
        ]);// Maak de kern woordjes aandere kleur in canva doc //
    }
}
