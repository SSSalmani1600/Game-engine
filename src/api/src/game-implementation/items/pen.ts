import { Item } from "../../game-base/gameObjects/Item";
import { PlayerSession } from "../types";
import { gameService } from "../../global";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { PickUp } from "../actions/pickUp";
import { Examine } from "../../game-base/actions/ExamineAction";
import { WoordPuzzelRoom } from "../rooms/woordpuzzelRoom";

export class PenItem extends Item implements Examine, PickUp {
    public static readonly Alias: string = "Pen";

    public constructor() {
        super(PenItem.Alias);
    }

    public name(): string {
        return "Pen";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().penPicked) {
            return new TextActionResult(["Je hebt de pen opgepakt, gebruik het om het contract te tekenen"]);
        }
        return new TextActionResult(["Op je bureau ligt een zwarte pen, glanzend in het zwakke licht van de bureaulamp."]);
    }

    public pickUp(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();

        // Check of de speler zich in de WoordPuzzelRoom bevindt
        if (playerSession.currentRoom === WoordPuzzelRoom.Alias) {
            playerSession.penPicked_2 = true;
            playerSession.inventory.push(PenItem.Alias);
            return new TextActionResult(["Je hebt de pen gepakt, je kan nu een woord gaan schrijven."]);
        }

        if (!playerSession.knowsAboutPen) {
            return new TextActionResult(["Kan niet, lees eerst het contract"]);
        }

        if (playerSession.penPicked) {
            return new TextActionResult(["Je hebt de pen gepakt, druk nu op \"sign\" om te tekenen"]);
        }

        playerSession.penPicked = true;
        playerSession.inventory.push(PenItem.Alias);

        return new TextActionResult(["Je hebt de pen gepakt, druk nu op \"sign\" om te tekenen"]);
    }
}
