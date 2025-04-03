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
            return new TextActionResult(["Je moet het puzzel afmaken. Praat met de Joker om verder te gaan."]);
        }
    }

    public open(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();
        if (playerSession.knowsAboutdoor) {
            gameService.nextroom("Flashback7");
            return new TextActionResult(["Je hebt de deur geopend. Je betreedt de volgende kamer."]);
        }
        else {
            return new TextActionResult(["De deur is gesloten. Praat eerst met de Joker om de deur te openen."]);
        }
    }
}
