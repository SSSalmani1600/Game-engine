import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { TalkAction } from "../../game-base/actions/TalkAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { nextRoomAction } from "../actions/NextRoomAction";
import { OpenAction } from "../actions/OpenAction";
import { RenCharacter } from "../characters/RenCharacter";
import { DoorItem } from "../items/DoorItem";

export class kamer3 extends Room {
    public static readonly Alias: string = "kamer3";

    public constructor() {
        super(kamer3.Alias);
    }

    public name(): string {
        return "Kamer 3";
    }

    public images(): string[] {
        const result: string[] = ["kamer3"];

        if (gameService.getPlayerSession().doorOpen) {
            result.push("kamer3-door-open");
        }
        return result;
    }

    public objects(): GameObject[] {
        return [
            new DoorItem(),
            new RenCharacter(),
        ];
    }

    public actions(): Action[] {
        return [
            new ExamineAction(),
            new OpenAction(),
            new TalkAction(),
            new nextRoomAction(),
        ];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Er is een deur naar het noorden.",
            "Er is een deur naar het westen.",

        ]);
    }
}
