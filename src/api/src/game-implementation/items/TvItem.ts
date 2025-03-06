import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { nextRoom } from "../actions/NextRoomAction";
import { Open } from "../actions/OpenAction";
import { PlayerSession } from "../types";

export class TVItem extends Item implements Examine, Open, nextRoom {
    public static readonly Alias: string = "tv";

    public constructor() {
        super(TVItem.Alias);
    }

    public nextRoom(): ActionResult | undefined {
        throw new Error("Method not implemented.");
    }

    public name(): string {
        return "tv";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().tvaan) {
            return new TextActionResult([("tv is aan")]);
        }
        else {
            return new TextActionResult([("De tv is uit je moet met ren praten om de tv aan te zetten.")]);
        }
    }

    public open(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();
        if (playerSession.tvaan) {
            return new TextActionResult(["De tv is al aan."]);
        }
        if (gameService.getPlayerSession().knowsAboutTV) {
            playerSession.tvaan = true;
            gameService.nextroom("tvkamer");
            return new TextActionResult(["Mijn Laatste Wandeling De straat is koud en verlaten. Mijn adem hangt in de lucht terwijl ik loop, nergens heen. Flits—ik sta op hetzelfde plein, jaren geleden. Warme handen in de mijne, haar lach weerkaatst tussen de gebouwen. De geur van kastanjes, de belofte van een toekomst. We waren gelukkig. Flits—terug in het heden. Het plein is leeg. Haar stem is weg. Alles is weg."]);
        }
        else {
            return new TextActionResult(["De tv is uit je moet met ren praten om de tv aan te zetten."]);
        }
    }
}
