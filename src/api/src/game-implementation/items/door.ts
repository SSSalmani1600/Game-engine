import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Open } from "../actions/OpenAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PlayerSession } from "../types";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { nextRoom } from "../actions/NextRoomAction";

export class Deur extends Item implements Examine, Open, nextRoom {
    public static readonly Alias: string = "Deur";

    public constructor() {
        super(Deur.Alias);
    }

    public nextRoom(): ActionResult | undefined {
        throw new Error("Method not implemented.");
    }

    public name(): string {
        return "Deur";
    }

    public examine(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();
        if (playerSession.knowsAboutdoor) {
            return new TextActionResult(["De deur is klaar om geopend te worden. Je kunt nu de deur openen."]);
        }
        else {
            return new TextActionResult(["Je moet de puzzel afmaken. Praat met de Joker om te beginnen met de puzzel."]);
        }
    }

    public open(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();
        if (playerSession.knowsAboutdoor) {
            gameService.nextroom("Flashback7");
            return new TextActionResult([`De geur van koude lucht en papier vulde de bank, terwijl ik daar stond, mijn hart bonzend in mijn borst. Stapels brieven lagen voor me—onbetaalde rekeningen, dreigende waarschuwingen. Mijn handen trilden. Wat nu?
            Uit mijn ooghoek zag ik iemand staan, een man in een donkere capuchon. Hij keek niet naar de brieven, maar naar mij. Zijn blik drukte zwaar op mijn schouders.
            Plots voelde ik een hand op mijn schouder. Mijn adem stokte. Langzaam draaide ik me om.`]);
        }
        else {
            return new TextActionResult(["De deur is gesloten. Praat eerst met de Joker om de deur te openen."]);
        }
    }
}
