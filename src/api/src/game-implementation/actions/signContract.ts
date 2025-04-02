import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class Sign {
    public abstract signContract(): ActionResult | undefined;
}

export class SignAction extends Action {
    public static readonly Alias: string = "Sign";
    public constructor() {
        super(SignAction.Alias, true);
    }

    public name(): string {
        return "Teken";
    }

    public execute(_alias: string, gameobjcects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameobjcects[0];

        if (gameObject.instanceOf(Sign)) {
            return gameObject.signContract();
        }
        return undefined;
    }
}
