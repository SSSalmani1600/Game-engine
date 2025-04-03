import { Item } from "../../game-base/gameObjects/Item";
import { PlayerSession } from "../types";
import { gameService } from "../../global";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { PickUp } from "../actions/pickUp";
import { Examine } from "../../game-base/actions/ExamineAction";

export class BrilItem extends Item implements Examine, PickUp {
    public static readonly Alias: string = "Bril";

    public constructor() {
        super(BrilItem.Alias);
    }

    public name(): string {
        return "Bril";
    }

    public examine(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();

        if (playerSession.inventory.includes(BrilItem.Alias)) {
            return new TextActionResult([
                "Je bekijkt de bril opnieuw. Hij lijkt oud, maar nog bruikbaar. Misschien kun je er iets mee ontdekken?",
            ]);
        }

        return new TextActionResult([
            "Op een stoffige plank ligt een bril met ronde glazen. Hij glinstert subtiel in het schemerlicht.",
        ]);
    }

    public pickUp(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();

        if (playerSession.inventory.includes(BrilItem.Alias)) {
            return new TextActionResult(["Je hebt de bril al opgepakt."]);
        }
        playerSession.brilPicked = true;
        playerSession.inventory.push(BrilItem.Alias);

        return new TextActionResult([
            "Je pakt de bril op. Misschien helpt hij je om dingen beter te zien.",
        ]);
    }
}
