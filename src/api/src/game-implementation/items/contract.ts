import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { PickUp } from "../actions/pickUp";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { PlayerSession } from "../types";
import { gameService } from "../../global";

export class ContractItem extends Item implements Examine, PickUp {
    public static readonly Alias: string = "contract";

    public constructor() {
        super(ContractItem.Alias);
    }

    public name(): string {
        return "Contract";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().contractPicked) {
            return new TextActionResult(["gepakt!"]);
        }
        return new TextActionResult(["niet gepakt"]);
    }

    public pickUp(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();

        if (!playerSession.knowsAboutcontract) {
            return new TextActionResult(["Je weet nog niet over het contract."]);
        }

        if (playerSession.contractPicked) {
            return new TextActionResult(["Je hebt het contract al gepakt."]);
        }

        playerSession.contractPicked = true;
        playerSession.inventory.push(ContractItem.Alias);
        console.log("Contract toegevoegd aan inventaris.");

        return new TextActionResult(["Contract gepakt en toegevoegd aan je inventaris!"]);
    }
}
