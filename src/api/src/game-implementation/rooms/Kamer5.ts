import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { TalkAction } from "../../game-base/actions/TalkAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { OpenAction } from "../actions/OpenAction";
import { RenCharacter } from "../characters/RenCharacter";
import { DoorItem } from "../items/DoorItem";
import { TVItem } from "../items/TvItem";

export class kamer5 extends Room {
    public static readonly Alias: string = "kamer5";

    public constructor() {
        super(kamer5.Alias);
    }

    public name(): string {
        return "Kamer 3";
    }

    public images(): string[] {
        const result: string[] = ["kamer3-door-open"];

        return result;
    }

    public objects(): GameObject[] {
        return [
            new DoorItem(),
            new TVItem(),
            new RenCharacter(),
        ];
    }

    public actions(): Action[] {
        return [
            new ExamineAction(),
            new OpenAction(),
            new TalkAction(),
        ];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Er is een deur naar het noorden.",
            "Er is een deur naar het westen.",
            "Er is een tv in het middel.",

        ]);
    }
}
