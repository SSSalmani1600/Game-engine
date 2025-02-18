import { BaseGameService } from "../../game-base/services/BaseGameService";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { StartupRoom } from "../rooms/StartupRoom";
import { PlayerSession } from "../types";
import { FlashbackRoom2 } from "../rooms/2-Flashback";
import { ShadowmanCharacter } from "../characters/shadowman";
import { SignContractAction } from "../actions/SignContract";
import { ContractItem } from "../items/contract";
import { PenItem } from "../items/pen";
import { RefuseContractAction } from "../actions/refuseContract";

/**
 * Implementation of the game service used to operate the game engine
 */
export class GameService extends BaseGameService<PlayerSession> {
    /**
     * Create a new instance of the game service
     */
    public constructor() {
        super("game");

        // Rooms
        this.registerGameObject(StartupRoom);
        this.registerGameObject(FlashbackRoom2);
        // Items
        this.registerGameObject(ContractItem);
        this.registerGameObject(PenItem);

        // Characters
        this.registerGameObject(ShadowmanCharacter);

        // Actions
        this.registerAction(SignContractAction);
        this.registerAction(RefuseContractAction);

       }

    /**
     * @inheritdoc
     */
    public createNewPlayerSession(): PlayerSession {
        return {
            currentRoom: StartupRoom.Alias,
            inventory: [],
        };
    }

    /**
     * Get the contents of the player inventory as a list of game objects instances
     *
     * @returns List of game object instances. Can be empty when no game objects were found.
     */
    public getGameObjectsFromInventory(): GameObject[] {
        return this.getGameObjectsByAliases(this.getPlayerSession().inventory);
    }
}
