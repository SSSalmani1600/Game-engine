import { BaseGameService } from "../../game-base/services/BaseGameService";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { StartupRoom } from "../rooms/StartupRoom";
import { PlayerSession } from "../types";
import { kamer3 } from "../rooms/Kamer3";
import { DoorItem } from "../items/DoorItem";
import { OpenAction } from "../actions/OpenAction";
import { RenCharacter } from "../characters/RenCharacter";
import { kamer4 } from "../rooms/kamer4";
import { nextRoomAction } from "../actions/NextRoomAction";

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
        this.registerGameObject(kamer3);
        this.registerGameObject(kamer4);
        // Items
        this.registerGameObject(DoorItem);

        // Characters
        this.registerGameObject(RenCharacter);

        // Actions
        this.registerAction(OpenAction);
        this.registerAction(nextRoomAction);
    }

    /**
     * @inheritdoc
     */
    public createNewPlayerSession(): PlayerSession {
        return {
            currentRoom: StartupRoom.Alias,
            inventory: [],
            knowsAboutTV: false,
            doorOpen: false,
            nextRoom: false,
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

    public nextroom(newRoomAlias: string): void {
        const playerSession: PlayerSession = this.getPlayerSession();
        playerSession.currentRoom = newRoomAlias;
    }
}
