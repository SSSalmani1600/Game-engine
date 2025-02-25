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
            return new TextActionResult([`De contract: Overeenkomst ter Overdracht
De ondergetekende, hierna "De Ondernemer", draagt hierbij alle rechten en eigendommen over aan "De Investeerder".
Vanwege de huidige omstandigheden is deze overeenkomst de enige uitweg. Ontbinding is niet mogelijk. Niet-naleving heeft gevolgen.
Door te tekenen bevestigt De Ondernemer volledig begrip en vrijwillige instemming.Door te tekenen erken ik ook mijn schuld en geef ik wat verschuldigd is.
-[Ruimte voor handtekening: [Leeg]]-`]);
        }

        playerSession.contractPicked = true;
        playerSession.inventory.push(ContractItem.Alias);
        console.log("Contract toegevoegd aan inventaris.");

        return new TextActionResult([`De contract: Overeenkomst ter Overdracht
De ondergetekende, hierna "De Ondernemer", draagt hierbij alle rechten en eigendommen over aan "De Investeerder".
Vanwege de huidige omstandigheden is deze overeenkomst de enige uitweg. Ontbinding is niet mogelijk. Niet-naleving heeft gevolgen.
Door te tekenen bevestigt De Ondernemer volledig begrip en vrijwillige instemming.Door te tekenen erken ik ook mijn schuld en geef ik wat verschuldigd is.
-[Ruimte voor handtekening: [Leeg]]-`]);
    }
}
