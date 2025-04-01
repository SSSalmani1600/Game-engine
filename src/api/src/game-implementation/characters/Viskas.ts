import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";

export class HerinneringsMeesterCharacter extends Character {
    public static readonly Alias: string = "HerinneringsMeester";
    private vraagIndex: number = 0;

    private kamerNamen: string[] = [
        "De kamer van beslissingen",
        "De mistige gang",
        "De geheime boekenplank",
        "De wiskundige val",
        "De ontrafelende volgorde"
    ];

    public constructor() {
        super(HerinneringsMeesterCharacter.Alias);
    }

    public name(): string {
        return "Herinneringsmeester";
    }

    public talk(choiceId?: number): ActionResult {
        const correctIndex = this.vraagIndex;

        if (choiceId !== undefined && choiceId >= 1 && choiceId <= 5) {
            if (choiceId - 1 === correctIndex) {
                this.vraagIndex++;
                if (this.vraagIndex >= this.kamerNamen.length) {
                    return new TextActionResult([
                        "Je hebt alle herinneringen juist geplaatst. De waarheid is onthuld."
                    ]);
                }
                return new TalkActionResult(
                    this,
                    [
                        "Juist! Volgende vraag...",
                        `Wat is de naam van kamer ${this.vraagIndex + 1}?`
                    ],
                    this.generateChoices()
                );
            } else {
                return new TextActionResult([
                    "Dat is niet de juiste kamer. Probeer het opnieuw."
                ]);
            }
        }

        // Startvraag
        return new TalkActionResult(
            this,
            [
                "Welkom, reiziger van herinneringen...",
                `Weet jij nog wat de naam was van kamer ${this.vraagIndex + 1}?`
            ],
            this.generateChoices()
        );
    }

    private generateChoices(): TalkChoice[] {
        return [
            new TalkChoice(1, "Kamer 1"),
            new TalkChoice(2, "Kamer 2"),
            new TalkChoice(3, "Kamer 3"),
            new TalkChoice(4, "Kamer 4"),
            new TalkChoice(5, "Kamer 5")
        ];
    }
}
