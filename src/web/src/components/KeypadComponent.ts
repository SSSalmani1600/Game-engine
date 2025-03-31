import { html } from "../helpers/webComponents";
import { GameEventService } from "../services/GameEventService";

const styles: string = `
    .keypad {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 5px;
        width: 100px;
    }
    button {
        width: 30px;
        height: 30px;
        font-size: 16px;
    }
`;

export class KeypadComponent extends HTMLElement {
    private _gameEventService: GameEventService = new GameEventService();

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = this.renderKeypad();
        this.shadowRoot.innerHTML = "";
        this.shadowRoot.appendChild(element);
    }

    private renderKeypad(): HTMLElement {
        const element: HTMLElement = html`
        <div>
            <style>
                ${styles}
            </style>
            <div class="keypad">
                <div><button>7</button></div>
                <div><button>8</button></div>
                <div><button>9</button></div>
                <div><button>4</button></div>
                <div><button>5</button></div>
                <div><button>6</button></div>
                <div><button>1</button></div>
                <div><button>2</button></div>
                <div><button>3</button></div>
                <div><button>0</button></div>
            </div>
        </div>`;

        this.addEventListeners(element);
        return element;
    }

    private addEventListeners(element: HTMLElement): void {
        element.querySelectorAll("button").forEach(button => {
            button.addEventListener("click", (event: Event) => {
                const target: EventTarget | null = event.target;
                if (target instanceof HTMLButtonElement) {
                    const value: string | undefined = target.dataset.value;
                    if (value !== undefined) {
                        document.dispatchEvent(new CustomEvent("keypadInput", { detail: value }));
                    }
                }
            });
        });
    }
}

customElements.define("keypad-component", KeypadComponent);
