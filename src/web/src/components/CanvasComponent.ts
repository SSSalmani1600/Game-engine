import { ActionReference, DefaultGameState, GameObjectReference, GameState } from "@shared/types";
import { css, html, htmlArray } from "../helpers/webComponents";
import { GameEventService } from "../services/GameEventService";
import { GameRouteService } from "../services/GameRouteService";
import { Page } from "../enums/Page";

/** CSS affecting the {@link CanvasComponent} */
const styles: string = css`
    :host {
        font-family: "Onesize";
        width: 100%;
        max-width: 1024px;
        height: 100%;
        display: grid;
        grid-template-columns: 1fr;
        grid-template-rows: auto calc(35vh + 10px) minmax(calc(35vh + 10px), 1fr) auto;
        grid-column-gap: 0px;
        grid-row-gap: 0px;
    }

    .title {
        text-align: center;
        margin-top: 10px;
        overflow: auto;
    }

    .header {
        display: flex;
        flex-direction: column;
        align-items: center;
        position: relative;
        margin-top: 10px;
    }

    .header img {
        width: auto;
        height: 100%;
        image-rendering: pixelated;
        cursor: pointer;
    }

    .content {
        flex-grow: 1;
        overflow: auto;
        margin-top: 10px;
        padding: 0 10px;
    }

    .footer {
        border-radius: 10px 10px 0 0;
        background-color: #52478b;
        border: 1px solid #332c57;
        margin-top: 10px;
        display: flex;
        height: 105px;
    }

    .footer .buttons {
        display: flex;
        flex-direction: column;
        overflow: auto;
        padding: 10px 10px 0 10px;
    }

    .footer .button {
        background-color: #7f6ed7;
        border: 1px solid #332c57;
        padding: 5px 10px;
        margin: 0 0 10px 10px;
        text-transform: uppercase;
        cursor: pointer;
        display: inline-block;
        user-select: none;
    }

    .footer .button.active,
    .footer .button:hover {
        background-color: #332c57;
    }
`;

/**
 * Represents the Canvas page
 */
export class CanvasComponent extends HTMLElement {
    /** Instance of the game event service */
    private readonly _gameEventService: GameEventService = new GameEventService();
    /** Instance of the game route service */
    private readonly _gameRouteService: GameRouteService = new GameRouteService();

    /** Current game state */
    private _currentGameState?: DefaultGameState;
    /** Current active action button */
    private _selectedActionButton?: ActionReference;
    private _selectedGameObjectButtons: Set<GameObjectReference> = new Set<GameObjectReference>();

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        void this.refreshGameState();
    }

    private async refreshGameState(): Promise<void> {
        const state: GameState = await this._gameRouteService.getGameState();
        this.updateGameState(state);
    }

    private updateGameState(state: GameState): void {
        if (state.type === "switch-page") {
            this._gameEventService.switchPage(state.page as Page);
            return;
        }

        this._currentGameState = state;
        this._selectedActionButton = undefined;
        this._selectedGameObjectButtons.clear();

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const elements: HTMLElement[] = htmlArray`
            <style>
                ${styles}
            </style>

            ${this.renderTitle()}
            ${this.renderHeader()}
            ${this.renderContent()}
            ${this.renderFooter()}
        `;

        while (this.shadowRoot.firstChild) {
            this.shadowRoot.firstChild.remove();
        }

        this.shadowRoot.append(...elements);

        this.attachClickEvent();
    }

    private renderTitle(): string {
        return this._currentGameState?.roomName ? `<div class="title">${this._currentGameState.roomName}</div>` : "";
    }

    private renderHeader(): string {
        const roomImages: string[] | undefined = this._currentGameState?.roomImages;

        if (roomImages && roomImages.length > 0) {
            return `
                <div class="header" id="room-header">
                    ${roomImages.map(url => `<img src="/assets/img/rooms/${url}.png" id="room-image" />`).join("")}
                </div>
            `;
        }

        return "";
    }

    private renderContent(): string {
        return `
            <div class="content">
                ${this._currentGameState?.text.map(text => `<p>${text}</p>`).join("") || ""}
            </div>
        `;
    }

    private renderFooter(): HTMLElement {
        return html`
            <div class="footer">
                <div class="buttons">
                    <div>
                        ${this._currentGameState?.actions.map(button => this.renderActionButton(button))}
                    </div>
                    <div>
                        ${this._selectedActionButton
                            ? this._currentGameState?.objects.map(button => this.renderGameObjectButton(button)) || ""
                            : ""
                        }
                    </div>
                </div>
            </div>
        `;
    }

    private renderActionButton(button: ActionReference): HTMLElement {
        const element: HTMLElement = html`
            <a class="button ${this._selectedActionButton === button ? "active" : ""}">
                ${button.name}
            </a>
        `;

        element.addEventListener("click", () => this.handleClickAction(button));

        return element;
    }

    /**
     * Render a game object button for a given game object reference
     *
     * @returns HTML element of the game object button
     */
    private renderGameObjectButton(button: GameObjectReference): HTMLElement {
        // Haal de huidige actie op uit de geselecteerde actieknop
        const currentAction: string | undefined = this._selectedActionButton?.name.toLowerCase(); // Zorgt ervoor dat de actie niet hoofdlettergevoelig is

        // Verberg "shadowman" als de actie "pickup" is
        if (currentAction === "pick up" && button.name.toLowerCase() === "shadowman") {
            return document.createElement("div");
        }
        // Verberg "shadowman" als de actie "sign" is
        if (currentAction === "sign" && button.name.toLowerCase() === "shadowman") {
            return document.createElement("div");
        }

        // Verberg "contract" en "pen" als de actie "talk to" is
        if (currentAction === "talk to" && ["contract", "pen"].includes(button.name.toLowerCase())) {
            return document.createElement("div");
        }

        const element: HTMLElement = html`
            <a class="button ${this._selectedGameObjectButtons.has(button) ? "active" : ""}">
                ${button.name}
            </a>
        `;

        element.addEventListener("click", () => this.handleClickGameObject(button));

        return element;
    }

    private async handleClickAction(button: ActionReference): Promise<void> {
        if (button.needsObject) {
            this._selectedActionButton = button;
            this._selectedGameObjectButtons.clear();
            this.render();
            return;
        }

        const state: GameState | undefined = await this._gameRouteService.executeAction(button.alias);
        if (state) {
            this.updateGameState(state);
        }
    }

    private async handleClickGameObject(button: GameObjectReference): Promise<void> {
        if (!this._selectedActionButton) {
            return;
        }

        this._selectedGameObjectButtons.add(button);
        const state: GameState | undefined = await this._gameRouteService.executeAction(
            this._selectedActionButton.alias,
            [...this._selectedGameObjectButtons].map(e => e.alias)
        );

        if (this._selectedGameObjectButtons.size >= 2) {
            this._selectedActionButton = undefined;
            this._selectedGameObjectButtons.clear();
        }

        this.render();

        if (state) {
            this.updateGameState(state);
        }
    }

    private attachClickEvent(): void {
        const roomImage: HTMLElement | null = this.shadowRoot!.getElementById("room-image");

        if (!roomImage) return;

        roomImage.addEventListener("click", event => {
            const rect: DOMRect = roomImage.getBoundingClientRect();
            const clickX: number = event.clientX - rect.left;
            const clickY: number = event.clientY - rect.top;

            console.log(`Clicked at: X=${clickX}, Y=${clickY}`);

            const clickableAreas: { x: number; y: number; width: number; height: number; action: string }[] = [
                { x: 120, y: 180, width: 80, height: 80, action: "je raakt de rood boek" },
            ];

            for (const area of clickableAreas) {
                if (clickX >= area.x && clickX <= area.x + area.width &&
                  clickY >= area.y && clickY <= area.y + area.height) {
                    alert(`Action: ${area.action}`);
                    return;
                }
            }
        });
    }
}
