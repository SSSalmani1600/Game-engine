import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { TalkAction } from "../../game-base/actions/TalkAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { OpenAction } from "../actions/OpenAction";
import { Joker } from "../characters/jokerCharacter";
import { Deur } from "../items/door";
import { TvRemote } from "../items/TvRemote";

export class puzzelKamer6 extends Room {
    public static readonly Alias: string = "kamer6";

    public constructor() {
        super(puzzelKamer6.Alias);
    }

    public name(): string {
        return "studiekamer";
    }

    public images(): string[] {
        return ["studiekamer"];
    }

    public objects(): GameObject[] {
        return [
            new Joker(),
            new Deur(),
            new TvRemote(),
        ];
    }

    public actions(): Action[] {
        return [
            new TalkAction(),
            new OpenAction(),
            new ExamineAction(),
        ];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Je staat op een kamer die je niet kent en er zit een persoon in de kamer.",
        ]);
    }
}
