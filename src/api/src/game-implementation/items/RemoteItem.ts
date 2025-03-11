import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Open } from "../actions/OpenAction";
import { nextRoom } from "../actions/NextRoomAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PlayerSession } from "../types";

export class RemoteItem extends Item implements Open, nextRoom {
    public static readonly Alias: string = "remote";

    public constructor() {
        super(RemoteItem.Alias);
    }

    public name(): string {
        return "remote";
    }

    public interact(): ActionResult {
        return this.turnOffTV();
    }

    public open(): ActionResult {
        return this.turnOffTV();
    }

    public nextRoom(): ActionResult {
        return this.moveToNextRoom();
    }

    private turnOffTV(): ActionResult {
        const playerSession: PlayerSession = gameService.getPlayerSession();

        if (!playerSession.knowsAboutTV) {
            return new TextActionResult(["De tv is al uit."]);
        }

        playerSession.knowsAboutTV = false;

        return this.moveToNextRoom();
    }

    private moveToNextRoom(): ActionResult {
        const playerSession: PlayerSession = gameService.getPlayerSession();

        playerSession.previousRoom = playerSession.currentRoom;

        playerSession.currentRoom = "Flashback7";

        return new TextActionResult([
            "Je drukt op de rode knop. De tv gaat uit",
            "en je verlaat de kamer. Je komt in een nieuwe kamer terecht.",
        ]);
    }
}
