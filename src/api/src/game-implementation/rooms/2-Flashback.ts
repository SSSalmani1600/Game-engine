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
import { TalkAction } from "../../game-base/actions/TalkAction";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";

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
        return new TextActionResult(["Ik herinner me die beslissing nog alsof het gisteren was. De kamer was duister, slechts verlicht door een zwakke bureaulamp. Het tikken van een zakhorloge vulde de ruimte, als een dreigend aftellen. De deur ging langzaam open, en een schaduwachtige gestalte stapte naar binnen. In zijn handen hield hij een gesloten dossier. Hij liep naar de tafel en legde het voor me neer. Met een trage, berekende beweging schoof hij een pen naar mijn kant. 'Het is tijd om een keuze te maken,' sprak hij met een stem die klonk als krassend papier."]) ;
    }
    // public actions(): Action[] {
    //     return [new SimpleAction("Doorgaan", "doorgaan ")];
    // }
    public actions(): Action[] {
        return [
            new ExamineAction(),  
            new SignContractAction(), 
            new RefuseContractAction(),
            new TalkAction()
        ];
    }
}
