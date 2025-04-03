import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";
import { gameService } from "../../global";

export class ShadowmanCharacter extends Character implements Examine {
    public static readonly Alias: string = "Shadowman";

    public constructor() {
        super(ShadowmanCharacter.Alias);
    }

    public name(): string {
        return "Schaduwman";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["De shadowman staat voor je, het is handig als we snel zijn!!"]);
    }

    public talk(_choiceId?: number): ActionResult | undefined {
        if (_choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    "Een zakelijke kans. Een tweede kans, misschien.",
                    "-De schaduwfiguur leunt iets naar voren.-",
                ],
                [new TalkChoice(3, "Oke, wat precies?"), new TalkChoice(11, "Waarom zou ik je vertrouwen?")]
            );
        }
        if (_choiceId === 11) {
            return new TalkActionResult(
                this,
                [
                    "''Je hebt geen keuze,'' zegt de stem, laag en glad als olie.Je zit in een kamer die je herkent, maar alles is mistig, alsof je naar een herinnering kijkt die zich nog niet volledig wil laten zien. Een figuur zit tegenover je, gehuld in schaduw. Zijn aanwezigheid is allesbehalve geruststellend.Hij..Hij dringt er op aan dat ik het contract teken, maar waarom?",
                ],
                [new TalkChoice(3, "Waar gaat deze contract nou over?")]
            );
        }

        if (_choiceId === 3) {
            gameService.getPlayerSession().knowsAboutcontract = true;

            return new TextActionResult([
                "Een eenvoudige overeenkomst. Jij zet je handtekening, en ik breng je terug naar de top." +
                " -Hij laat een subtiele glimlach zien, nauwelijks merkbaar onder de schaduw van zijn hoed.-" +
                "  Je krijgt alles terug wat je verloren hebt… macht, geld, respect. Maar alles heeft zijn prijs." +
                " Een contract dat je lot zal bepalen. Hier, ik leg het voor je neer. Neem je tijd… en bekijk het goed",
            ]);
        }
        if (_choiceId === 2) {
            gameService.getPlayerSession().knowsAboutcontract = true;

            return new TextActionResult([
                "Ik houd een contract in mijn handen—een contract dat je lot zal bepalen. Hier, ik leg het voor je neer. Neem je tijd… en bekijk het goed.",
            ]);
        }
        if (_choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "Een zakelijke kans. Een tweede kans, misschien.",
                    "-De schaduwfiguur leunt iets naar voren.-",
                ],
                [new TalkChoice(3, "Oke, wat precies?"), new TalkChoice(11, "Waarom zou ik je vertrouwen?")]
            );
        }
        return new TalkActionResult(
            this,
            [
                "De schaduwman staat voor je met een document in zijn handen. Zijn houding is ontspannen, maar er schuilt iets dreigends in zijn stem.",
            ],
            [new TalkChoice(1, "Wie ben jij?"), new TalkChoice(2, "Wat heb je in je handen?")]
        );
    }
}
