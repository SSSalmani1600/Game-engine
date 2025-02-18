import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Room } from "../../game-base/gameObjects/Room";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ShadowmanCharacter } from "../characters/shadowman";
import { SignContractAction } from "../actions/SignContract";
import { ContractItem } from "../items/contract";
import { PenItem } from "../items/pen";
import { RefuseContractAction } from "../actions/refuseContract";

export class FlashbackRoom2 extends Room {
    public static readonly Alias: string = "Flashback_2";

    public constructor() {
        super(FlashbackRoom2.Alias);
    }
    public name(): string {
        return "FlashBack Lifestory-2";
    }
    public images(): string[] {
        return ["Flashback2_1"];
    }
    public objects(): GameObject[] {
        return [
            new ShadowmanCharacter(),
            new ContractItem(), 
            new PenItem()
        ]
    }
    public examine(): ActionResult | undefined {
        return undefined;
    }
    // public actions(): Action[] {
    //     return [new SimpleAction("Doorgaan", "doorgaan ")];
    // }
    public actions(): Action[] {
        return [
            new ExamineAction(),  
            new SignContractAction(), 
            new RefuseContractAction()
        ];
    }
}
