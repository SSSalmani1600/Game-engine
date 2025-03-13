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
import { WoordPuzzelRoom } from "../rooms/woordpuzzelRoom";
import { Muur } from "../items/muur";
import { WoordBord } from "../characters/woordenbord";
import { Kast } from "../items/kast";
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
        this.registerGameObject(WoordPuzzelRoom);

        // Items
        this.registerGameObject(ContractItem);
        this.registerGameObject(PenItem);
        this.registerGameObject(TVItem);
        this.registerGameObject(RemoteItem);
        this.registerGameObject(Muur);
        this.registerGameObject(WoordBord);
        this.registerGameObject(Kast);

        // Characters
        this.registerGameObject(MysteriousMan);
        this.registerGameObject(ShadowmanCharacter);
        this.registerGameObject(RenCharacter);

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
            penPuzzel: false,
            viewedWall: false,
            searchingHint: false,
            penPicked_2: false,
            woordPuzzelklaar: false,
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
