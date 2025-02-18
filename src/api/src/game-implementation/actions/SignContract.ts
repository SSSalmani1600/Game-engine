import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class SignContract {
    public abstract signContract(): ActionResult | undefined;
}

export class SignContractAction extends Action {
    public static readonly Alias: string = "Sign Contract";
    public constructor() {
        super(SignContractAction.Alias, true);
    }
    public name(): string {
        return "sign Contract";
    }
    public execute(_alias: string, _gameobjcects: GameObject[]): ActionResult | undefined {
        return undefined;
    }
}
