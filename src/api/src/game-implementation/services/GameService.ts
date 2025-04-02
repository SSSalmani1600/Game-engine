import { BaseGameService } from "../../game-base/services/BaseGameService";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { StartupRoom } from "../rooms/StartupRoom";
import { PlayerSession } from "../types";
import { Flashback7Room } from "../rooms/Flashback7Room";
import { kamer5 } from "../rooms/Kamer5";
import { Tvkamer } from "../rooms/Tvkamer";
import { MysteriousMan } from "../characters/MysteriousMan";
import { FlashbackRoom2 } from "../rooms/2-Flashback";
import { ShadowmanCharacter } from "../characters/shadowman";
import { ContractItem } from "../items/contract";
import { PenItem } from "../items/pen";
import { PickUpAction } from "../actions/pickUp";
import { SignAction } from "../actions/signContract";
import { OpenAction } from "../actions/OpenAction";
import { nextRoomAction } from "../actions/NextRoomAction";
import { RenCharacter } from "../characters/RenCharacter";
import { TVItem } from "../items/TvItem";
import { RemoteItem } from "../items/RemoteItem";
import { Flashback9Room } from "../rooms/Flashbackroom9";
import { EliasCharacter } from "../characters/EliasCharacter";
import { Kamer10 } from "../rooms/Kamer10";
import { Viskas } from "../characters/Viskas";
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
        this.registerGameObject(Flashback7Room);
        this.registerGameObject(FlashbackRoom2);
        this.registerGameObject(kamer5);
        this.registerGameObject(Tvkamer);
        this.registerGameObject(Flashback9Room);
        this.registerGameObject(Kamer10);

        // Items
        this.registerGameObject(ContractItem);
        this.registerGameObject(PenItem);
        this.registerGameObject(TVItem);
        this.registerGameObject(RemoteItem);

        // Characters
        this.registerGameObject(MysteriousMan);
        this.registerGameObject(ShadowmanCharacter);
        this.registerGameObject(RenCharacter);
        this.registerGameObject(EliasCharacter);
        this.registerGameObject(Viskas);

        // Actions
        this.registerAction(PickUpAction);
        this.registerAction(SignAction);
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
            contractPicked: false,
            knowsAboutcontract: false,
            penPicked: false,
            knowsAboutPen: false,
            signedContract: false,
            tvaan: false,
            nextRoomType: "",
            previousRoom: "",
            tvOff: false,
            Flashback9Done: false,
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
