import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { nextRoom } from "../actions/NextRoomAction";
import { Open } from "../actions/OpenAction";
import { PlayerSession } from "../types";

export class DoorItem extends Item implements Examine, Open, nextRoom {
    public static readonly Alias: string = "door";

    public constructor() {
        super(DoorItem.Alias);
    }

    public nextRoom(): ActionResult | undefined {
        throw new Error("Method not implemented.");
    }

    public name(): string {
        return "Door";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().doorOpen) {
            return new TextActionResult([("De deur is geopend.")]);
        }
        else {
            return new TextActionResult([("De deur is gesloten.")]);
        }
    }

    public open(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();
        if (playerSession.doorOpen) {
            return new TextActionResult(["De deur is al geopend."]);
        }
        if (gameService.getPlayerSession().knowsAboutTV) {
            playerSession.doorOpen = true;
            gameService.nextroom("kamer4");
            return new TextActionResult(["De deur is geopend. Je betreedt kamer 2."]);
        }
        else {
            return new TextActionResult(["De deur is gesloten. Ik moet de tv aanzetten om de deur te openen."]);
        }
    }
}
