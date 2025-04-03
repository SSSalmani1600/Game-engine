import { Item } from "../../game-base/gameObjects/Item";
import { PlayerSession } from "../types";
import { gameService } from "../../global";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { PickUp } from "../actions/pickUp";
import { Examine } from "../../game-base/actions/ExamineAction";

export class PenItem extends Item implements Examine, PickUp {
    public static readonly Alias: string = "Pen";

    public constructor() {
        super(PenItem.Alias);
    }

    public name(): string {
        // Check of de speler zich in de WoordPuzzelRoom bevindt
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

        if (!playerSession.knowsAboutPen) {
            return new TextActionResult(["Kan niet, lees eerst het contract"]);
        }

        if (playerSession.penPicked) {
            return new TextActionResult(["Je hebt de pen gepakt, druk nu op \"tekken\" om te tekenen"]);
        }

        playerSession.penPicked = true;

        console.log("INVENTORY BEFORE:", playerSession.inventory);
        playerSession.inventory.push(PenItem.Alias);
        console.log("INVENTORY AFTER:", playerSession.inventory);

        return new TextActionResult(["Je hebt de pen gepakt, druk nu op \"tekken\" om te tekenen"]);
    }
}
