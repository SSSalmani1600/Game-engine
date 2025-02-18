import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Character } from "../../game-base/gameObjects/Character";

export class ShadowmanCharacter extends Character {
    public static readonly Alias: string = "Shadowman";

    public constructor (){
        super(ShadowmanCharacter.Alias);
    }
    
    public name(): string {
        return "Shadowman";
    }
    
    public talk(_choiceId?: number): ActionResult | undefined {
        return undefined;
    }
} 
