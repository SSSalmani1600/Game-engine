import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { PickUp } from "../actions/pickUp";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { PlayerSession } from "../types";
import { gameService } from "../../global";
import { Sign } from "../actions/signContract";

export class ContractItem extends Item implements Examine, PickUp, Sign {
    public static readonly Alias: string = "contract";

    public constructor() {
        super(ContractItem.Alias);
    }

    public name(): string {
        return "Contract";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().contractPicked) {
            return new TextActionResult(["Het contract bevat een overdracht van rechten en eigendommen van \"De Ondernemer\" aan \"De Investeerder\". Ontbinding is niet mogelijk en niet-naleving heeft gevolgen. Door te tekenen bevestigt de ondernemer instemming en erkenning van schuld. Dit is de enige uitweg uit de val van schulden en eenzaamheid."]);
        }
        return new TextActionResult(["De schaduwman bood ons een contract aan. Het zou handig zijn als je het oppakt en leest."]);
    }

    public pickUp(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();

        if (!playerSession.knowsAboutcontract) {
            return new TextActionResult(["Je weet nog niet over het contract."]);
        }

        if (playerSession.contractPicked) {
            return new TextActionResult([
                `
De contract: Overeenkomst ter Overdracht\n
\nDe ondergetekende, hierna "De Ondernemer", draagt hierbij alle rechten en eigendommen over aan "De Investeerder".\n
Vanwege de huidige omstandigheden is deze overeenkomst de enige uitweg. Ontbinding is niet mogelijk. Niet-naleving heeft gevolgen.\n
Door te tekenen bevestigt De Ondernemer volledig begrip en vrijwillige instemming.\n
Door te tekenen erken ik ook mijn schuld en geef ik wat verschuldigd is.\n
\n\t-[Ruimte voor handtekening: [Leeg]]-\n (pak eerst de pen)
`,
            ]);
        }

        playerSession.contractPicked = true;
        playerSession.knowsAboutPen = true;
        playerSession.inventory.push(ContractItem.Alias);

        return new TextActionResult([
            `De contract: Overeenkomst ter Overdracht
De ondergetekende, hierna "De Ondernemer", draagt hierbij alle rechten en eigendommen over aan "De Investeerder".
Vanwege de huidige omstandigheden is deze overeenkomst de enige uitweg. Ontbinding is niet mogelijk. Niet-naleving heeft gevolgen.
Door te tekenen bevestigt De Ondernemer volledig begrip en vrijwillige instemming.Door te tekenen erken ik ook mijn schuld en geef ik wat verschuldigd is.
-[Ruimte voor handtekening: [Leeg]]- (pak eerst de pen)`,
        ]);
    }

    public signContract(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();
        playerSession.signedContract = true;
        return new TextActionResult([
            "----Contract getekent----Je hebt veel verloren, maar vanaf nu zal alles anders zijn. Spijt zul je niet krijgen... kwaadaardige lach",
        ]);
    }
}
