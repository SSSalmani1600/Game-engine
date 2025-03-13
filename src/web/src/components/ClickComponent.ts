import { DefaultGameState } from "@shared/types";
import { GameRouteService } from "../services/GameRouteService";

const styles: string = `
:host { display: block; position: relative; width: 100%; height: 100%; }
.title { font-size: 24px; font-weight: bold; }
.header { margin-top: 10px; position: relative; width: 100%; height: 70vh; }
.clickable-room { width: 100%; height: 100%; object-fit: contain; cursor: pointer; }
.clickable-area { position: absolute; background: rgba(255,0,0,0.3); border: 1px solid rgba(255,0,0,0.5); pointer-events: none; }
`;

export class ClickComponent extends HTMLElement {
    private game = new GameRouteService();
    private state?: DefaultGameState;
    private cleanup?: () => void;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        void this.refresh();
    }

    public disconnectedCallback(): void {
        this.cleanup?.();
    }

    private async refresh(): Promise<void> {
        try {
            const state: DefaultGameState = await this.game.getGameState() as DefaultGameState;
            if (!("roomAlias" in state)) return;
            if ("page" in state) return;
            this.state = state;
            this.toggleVisibility();
            if (this.state.roomAlias === "kamer6") {
                this.render();
            }
        }
        catch (error) {
            console.error("Error:", error);
        }
    }

    private toggleVisibility(): void {
        this.style.display = this.state?.roomAlias === "kamer6" ? "block" : "none";
    }

    private render(): void {
        if (!this.shadowRoot) return;

        this.shadowRoot.innerHTML = `
            <style>${styles}</style>
            ${this.state?.roomName ? `<div class="title">${this.state.roomName}</div>` : ""}
            <div class="header">
                <img src="/assets/img/rooms/kamer6.png" class="clickable-room" alt="Room 6">
                <div class="clickable-area" style="left:120px;top:250px;width:80px;height:100px"></div>
            </div>
        `;

        const img: HTMLImageElement = this.shadowRoot.querySelector<HTMLImageElement>(".clickable-room")!;
        this.cleanup = () => img.removeEventListener("click", this.handleClick);

        if (img.complete) {
            this.initClick(img);
        }
        else {
            img.addEventListener("load", () => this.initClick(img));
        }
    }

    private initClick(img: HTMLImageElement): void {
        img.addEventListener("click", this.handleClick);
    }

    private handleClick = (e: MouseEvent): void => {
        const img: HTMLImageElement = e.currentTarget as HTMLImageElement;
        const rect: DOMRect = img.getBoundingClientRect();
        const scaleX: number = img.naturalWidth / rect.width;
        const scaleY: number = img.naturalHeight / rect.height;

        const x: number = Math.round((e.clientX - rect.left) * scaleX);
        const y: number = Math.round((e.clientY - rect.top) * scaleY);

        if (x >= 120 && x <= 200 && y >= 250 && y <= 350) {
            void this.game.executeAction("nextRoom").then(state => state && this.refresh());
            alert("📖 Je bekijkt het boek...");
        }
    };
}
