import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Room } from "../../game-base/gameObjects/Room";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Viskas } from "../characters/Viskas";

export class Kamer10 extends Room {
    public static readonly Alias: string = "Kamer10";

    public constructor() {
        super(Kamer10.Alias);
    }

    public name(): string {
        return "De ontrafelende volgorde";
    }

    public images(): string[] {
        return ["kamer10"];
    }

    public objects(): GameObject[] {
        return [
            new Viskas() // Viskas is nu de quizmaster en stelt vragen via talk()
        ];
    }

    public examine(): ActionResult {
        return new TextActionResult([
            "Viskas kijkt je aan en zegt: 'De herinneringen zijn verspreid. Alleen wie ze juist herkent, mag verder.'",
            "Praat met Viskas om het spel te starten."
        ]);
    }
}
