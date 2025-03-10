import { BaseGameService } from "../../game-base/services/BaseGameService";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { StartupRoom } from "../rooms/StartupRoom";
import { PlayerSession } from "../types";
import { FlashbackRoom2 } from "../rooms/2-Flashback";
import { ShadowmanCharacter } from "../characters/shadowman";
import { ContractItem } from "../items/contract";
import { PenItem } from "../items/pen";
import { PickUpAction } from "../actions/pickUp";
import { SignAction } from "../actions/signContract";
import { WoordPuzzelRoom } from "../rooms/woordPuzzelRoom_p2";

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
        this.registerGameObject(WoordPuzzelRoom);
        // Items
        this.registerGameObject(ContractItem);
        this.registerGameObject(PenItem);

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
            contractPicked: false,
            knowsAboutcontract: false,
            penPicked: false,
            knowsAboutPen: false,
            signedContract: false,
            nextRoomType: "",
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
