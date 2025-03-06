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
        return "Pen";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().penPicked) {
            return new TextActionResult(["pen gepakt!"]);
        }
        return new TextActionResult(["pen niet gepakt"]);
    }

    public pickUp(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();
        if (!playerSession.knowsAboutPen) {
            return new TextActionResult(["Kan niet, lees eerst het contract"]);
        }

        if (playerSession.penPicked) {
            return new TextActionResult(["Je hebt de pen gepakt, druk nu op \"sign\" om te tekenen"]);
        }

        playerSession.penPicked = true;
        playerSession.inventory.push(PenItem.Alias);
        console.log("Pen toegevoegd aan inventaris.");

        return new TextActionResult(["Je hebt de pen gepakt, druk nu op \"sign\" om te tekenen"]);
    }
}
