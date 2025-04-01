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
            new Viskas()
        ];
    }

    public examine(): ActionResult {
        return new TextActionResult([
            "Je betreedt de laatste kamer: De ontrafelende volgorde. De lucht trilt, alsof tijd zelf je op de proef stelt.",
            "Voor je verschijnen vijf zwevende taferelen, elk een moment uit je reis.",
            "Een stem zegt: 'Zet de herinneringen op volgorde. Begin bij het eerste wat je meemaakte.'",
            "",
            "1. De mistige gang: Een gang gevuld met rook, waar een klok achteruit tikte terwijl spiegelbeelden je nakeken.",
            "2. De geheime boekenplank: Een bibliotheek waar je een sleutel vond tussen een dichtgeslagen boek.",
            "3. De kamer van beslissingen: Een kamer waar een pen op de grond lag, en een geheimzinnige muur iets fluisterde.",
            "4. De wiskundige val: Een koude kamer met een rood licht boven een bevroren bassin, waar cijfers op de vloer verschenen.",
            "5. De ontrafelende volgorde: Een kamer met een gesloten deur die enkel openging toen je jouw naam fluisterde.",
            "",
            "Tik het commando: volgorde [nummers, gescheiden door spaties], bijvoorbeeld: volgorde 3 1 2 4 5"
        ]);
    }
}
