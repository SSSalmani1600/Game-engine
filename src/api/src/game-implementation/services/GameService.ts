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
import { Flashback9Room } from "../rooms/Flashbackroom9";
import { EliasCharacter } from "../characters/EliasCharacter";
import { BrilItem } from "../items/bril";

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
        this.registerGameObject(Flashback9Room);
        this.registerGameObject(StartupRoom);
        this.registerGameObject(Flashback7Room);
        this.registerGameObject(FlashbackRoom2);
        this.registerGameObject(kamer5);
        this.registerGameObject(Tvkamer);

        // Items
        this.registerGameObject(WoordBord);
        this.registerGameObject(Muur);
        this.registerGameObject(Kast);
        this.registerGameObject(WoordPuzzelRoom);
        this.registerGameObject(ContractItem);
        this.registerGameObject(PenItem);
        this.registerGameObject(TVItem);
        this.registerGameObject(RemoteItem);
        this.registerGameObject(BrilItem);

        // Characters
        this.registerGameObject(MysteriousMan);
        this.registerGameObject(ShadowmanCharacter);
        this.registerGameObject(RenCharacter);
        this.registerGameObject(EliasCharacter);

        // Actions
        this.registerAction(PickUpAction);
        this.registerAction(SignAction);
        this.registerAction(OpenAction);
        this.registerAction(nextRoomAction);
        this.registerAction(PickUpAction);
    }

    /**
     * Update the game state to ensure the UI updates properly
     */
    private updateGameState(): void {
        // Implementation of the game state update logic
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
            tvOff: false,
            previousRoom: "",
            penPuzzel: false,
            viewedWall: false,
            searchingHint: false,
            woordPuzzelklaar: false,
            brilPicked: false,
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

    /**
     * Move the player to the next room and update the game state
     *
     * @param newRoomAlias The alias of the room the player should move to
     */
    public nextroom(newRoomAlias: string): void {
        const playerSession: PlayerSession = this.getPlayerSession();
        playerSession.previousRoom = playerSession.currentRoom; // Store previous room
        playerSession.currentRoom = newRoomAlias;

        this.updateGameState(); // ✅ Force game state update so UI updates properly
    }

    // In your GameService class
    public addToInventory(itemAlias: string): void {
        const playerSession: PlayerSession = this.getPlayerSession();
        if (!playerSession.inventory.includes(itemAlias)) {
            playerSession.inventory.push(itemAlias);
            this.updateGameState();
        }
    }

    public removeFromInventory(itemAlias: string): void {
        const playerSession: PlayerSession = this.getPlayerSession();
        playerSession.inventory = playerSession.inventory.filter(alias => alias !== itemAlias);
        this.updateGameState();
    }

    public getInventory(): string[] {
        return [...this.getPlayerSession().inventory];
    }
}
