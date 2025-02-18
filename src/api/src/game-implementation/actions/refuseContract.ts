import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class RefuseContract {
    public abstract refuseContract(): ActionResult | undefined;
}

export class RefuseContractAction extends Action {
    public static readonly Alias: string = "Refuse Contract";
    public constructor() {
        super(RefuseContractAction.Alias, false);
    }
    public name(): string {
        return "Refuse Contract";
    }
    public execute(_alias: string, _gameobjcects: GameObject[]): ActionResult | undefined {
        return undefined;
    }
}
