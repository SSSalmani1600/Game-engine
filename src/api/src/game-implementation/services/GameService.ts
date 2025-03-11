import { BaseGameService } from "../../game-base/services/BaseGameService";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { StartupRoom } from "../rooms/StartupRoom";
import { PlayerSession } from "../types";
import { FlashbackRoom } from "../rooms/FlashbackRoom";
import { RekensomRoom } from "../rooms/RekensomRoom8";
import { BordItem } from "../items/BordItem";
import { Flashback7Room } from "../rooms/Flashback7Room";
import { MysteriousMan } from "../characters/MysteriousMan";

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
        this.registerGameObject(FlashbackRoom);
        this.registerGameObject(RekensomRoom);

        // Items
        this.registerGameObject(BordItem);
        this.registerGameObject(Flashback7Room);

        // Characters
        this.registerGameObject(MysteriousMan);
    }

    /**
     * @inheritdoc
     */
    public createNewPlayerSession(): PlayerSession {
        return {
            currentRoom: StartupRoom.Alias,
            inventory: [],
            knowsAboutBoard: false,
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
