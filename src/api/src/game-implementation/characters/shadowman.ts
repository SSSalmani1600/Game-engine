import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";

export class ShadowmanCharacter extends Character {
    public static readonly Alias: string = "Shadowman";

    public constructor() {
        super(ShadowmanCharacter.Alias);
    }

    public name(): string {
        return "Shadowman";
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

        if (_choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "Een simpele overeenkomst. Jij krijgt wat je wilt. Ik krijg wat ik nodig heb.",
                    "-De schaduwman schuift het contract naar voren.-",
                ],
                [
                    new TalkChoice(4, "Teken het contract"),
                    new TalkChoice(5, "Lees het contract"),
                    new TalkChoice(6, "Weiger het contract")
                ]
            );
        }

        if (_choiceId === 4) {
            return new TalkActionResult(
                this,
                [
                    "-Mijn hand trilde terwijl ik de pen vastpakte. Dit was onvermijdelijk. De inkt gleed over het papier, en de deal was bezegeld.-",
                    "-De schaduwman glimlacht even en steekt zijn hand uit.-",
                ],
                [
                    new TalkChoice(7, "Schud zijn hand"),
                    new TalkChoice(8, `"Dit voelt niet goed..."`),
                    new TalkChoice(17, "-naar volgende hoofdstuk-")
                ]
            );
        }

        if (_choiceId === 5) {
            return new TalkActionResult(
                this,
                [
                    "Overeenkomst ter financiële overname: " +
                        "Dit document bevestigt dat de ondergetekende, hierna te noemen 'De Ondernemer', akkoord gaat met de volledige overdracht van alle bedrijfsactiva aan een geassocieerde entiteit, hierna te noemen 'De Investeerder'." +
                        "De Ondernemer erkent dat het bedrijf zich in een ernstige neerwaartse spiraal bevindt, waarbij financiële middelen zijn uitgeput en schuldeisers steeds dwingender optreden. Gezien de omstandigheden is deze transactie de enige reële optie om verdere juridische en persoonlijke gevolgen te vermijden." +
                        "De Ondernemer begrijpt en accepteert dat deze overeenkomst onomkeerbaar is. Binnen 30 dagen zal alle operationele controle worden overgedragen. Elke poging tot annulering of contractbreuk kan leiden tot juridische stappen en financiële sancties." +
                        " Door ondertekening verklaart De Ondernemer dat hij uit vrije wil handelt en volledig op de hoogte is van de implicaties van deze transactie.",
                    "-[Ruimte voor handtekening [Leeg] ]-",
                    "-De letters lijken even te bewegen... een spel van licht of... iets anders?-",
                ],
                [
                    new TalkChoice(9, "Teken het contract"),
                    new TalkChoice(10, "Laat het contract liggen"),
                    new TalkChoice(14, "Probeer iets uit te wissen"),
                ]
            );
        }

        if (_choiceId === 6) {
            return new TalkActionResult(
                this,
                [
                    "Ik duwde het contract weg. De blik van de mysterieuze man veranderde, zijn ogen vernauwden zich.",
                    "'Denk hier goed over na,' zei hij op een lage toon, terwijl hij de documenten langzaam terug naar zich toe schoof.",
                ],
                [new TalkChoice(16, "Blijf zitten en zwijg")]
            );
        }

        if (_choiceId === 10) {
            return new TalkActionResult(
                this,
                [
                    "Je laat het contract liggen, maar de schaduwman kijkt je strak aan.",
                    "'Je kunt het contract niet negeren, het zal blijven wachten op je beslissing,' zegt hij met een bittere glimlach.",
                ],
                [new TalkChoice(4, "Teken het contract"), new TalkChoice(16, "Blijf zitten en zwijg")]
            );
        }

        if (_choiceId === 14) {
            return new TalkActionResult(
                this,
                [
                    "Je pakt een pen en probeert wat uit te wissen, maar de letters lijken zich weer snel te herstellen. Het contract blijft hetzelfde.",
                    "'Het is geen zin om te proberen de voorwaarden te veranderen,' zegt de schaduwman kalm. 'Het is al getekend.'",
                ],
                [new TalkChoice(4, "Teken het contract"), new TalkChoice(5, "Lees het contract")]
            );
        }

        if (_choiceId === 8) {
            return new TalkActionResult(
                this,
                [
                    "'Natuurlijk, het voelt niet goed,' zegt de schaduwman. 'Maar soms moet je dingen doen die niet goed voelen om vooruit te komen.'",
                    "De man leunt achterover en wacht geduldig. Het lijkt of hij weet dat je uiteindelijk geen andere keuze hebt.",
                ],
                [new TalkChoice(17, "-naar volgende hoofdstuk-")]
            );
        }

        if (_choiceId === 13) {
            return new TalkActionResult(
                this,
                [
                    "De schaduwman kijkt je met een koudere blik aan. 'Het is te laat om terug te trekken. Je zult het contract tekenen.'",
                    "Zijn stem klinkt nu als een bevel. De tijd dringt. Hij pakt je hand en legt de pen in je palm.",
                ],
                [new TalkChoice(4, "Teken het contract")]
            );
        }

        if (_choiceId === 7) {
            return new TalkActionResult(
                this,
                [
                    "-Je voelt de koude grip van zijn hand, maar de deal is beklonken.",
                    "'Goed, we hebben een overeenkomst,' zegt de schaduwman, terwijl hij een envelop uit zijn zak haalt en het contract opbergt.",
                ],
                [new TalkChoice(17, "-naar volgende hoofdstuk-")]
            );
        }

        if (_choiceId === 16) {
            return new TalkActionResult(
                this,
                [
                    "De stilte hangt zwaar in de lucht. De schaduwman zegt niets, maar je kunt voelen dat hij wacht op je besluit. Er is geen ontkomen aan.",
                    "Zijn ogen lijken je te doorboren, maar het lijkt erop dat je geen andere keuze hebt dan het contract te ondertekenen.",
                ],
                [new TalkChoice(4, "Teken het contract"), new TalkChoice(5, "Lees het contract")]
            );
        }

        if (_choiceId === 2) {
            return new TalkActionResult(
                this,
                [
                    "Het document in de handen van de schaduwman lijkt eenvoudig, maar er is iets mysterieus aan. Het is een contract, maar je kunt de details niet goed lezen vanwege de vage symbolen en vreemde tekst die zich steeds lijkt te verschuiven.",
                    "'Dit,' zegt hij, terwijl hij het document iets dichter bij je houdt, 'is de overeenkomst die we moeten sluiten. Het is simpel, maar zijn gevolgen zijn groot. Teken het, en je krijgt wat je wilt.'",
                    "Je voelt een lichte onrust, maar de man blijft kalm, zijn ogen kijken recht in de jouwe. Het contract lijkt je aan te trekken, alsof het je toekomst kan veranderen.",
                ],
                [
                    new TalkChoice(4, "Teken het contract"),
                    new TalkChoice(5, "Lees het contract"),
                    new TalkChoice(6, "Weiger het contract"),
                ]
            );
        }
        if (_choiceId === 11) {
            return new TalkActionResult(
                this,
                [
                    "'Waarom zou ik je vertrouwen?' vraag je, terwijl je de man strak aankijkt.",
                    "'Omdat ik je iets bied dat je anders nooit zult krijgen,' antwoordt de schaduwman met een kille glimlach.",
                    "'De keuze is simpel. Vertrouw je me, of verlies je alles?'"
                ],
                [
                    new TalkChoice(4, "Teken het contract"),
                    new TalkChoice(5, "Lees het contract"),
                    new TalkChoice(6, "Weiger het contract")
                ]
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
