import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Room } from "../../game-base/gameObjects/Room";

export class Tvkamer extends Room {
    public static readonly Alias: string = "tvkamer";
    public previousRoom: Room | undefined;

    public constructor(previousRoom?: Room) {
        super(Tvkamer.Alias);
        this.previousRoom = previousRoom;
    }

    public name(): string {
        return "TV Kamer";
    }

    public images(): string[] {
        return ["tvkamer"];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Mijn Laatste Wandeling\n" +
            "De straat is koud en verlaten. Mijn adem hangt in de lucht terwijl ik loop, nergens heen.\n" +
            "Flits—ik sta op hetzelfde plein, jaren geleden. Warme handen in de mijne, haar lach weerkaatst tussen de gebouwen.\n" +
            "De geur van kastanjes, de belofte van een toekomst. We waren gelukkig.\n" +
            "Flits—terug in het heden. Het plein is leeg. Haar stem is weg. Alles is weg.",
        ]);
    }
}
