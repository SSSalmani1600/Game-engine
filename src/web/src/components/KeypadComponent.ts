import { css, html } from "../helpers/webComponents";
import { KeypadService } from "../services/KeypadService";

const styles: string = css`
    .modal {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 20px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        border-radius: 8px;
        z-index: 1000;
        opacity: 1;
        transition: opacity 0.3s ease;
    }
    .keypad {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 5px;
        width: 120px;
    }
    button {
        width: 40px;
        height: 40px;
        font-size: 16px;
        color: black;
    }
    .display {
        font-size: 20px;
        margin-bottom: 10px;
        text-align: center;
        padding: 10px;
        background: #000000;
        border-radius: 5px;
    }
    .action-buttons {
        display: flex;
        justify-content: space-between;
        margin-top: 10px;
    }
    .close-button {
        background: red;
        color: white;
        border: none;
        border-radius: 5px;
        width: 40px;
        height: 40px;
        font-size: 16px;
        cursor: pointer;
    }
    .submit-button {
        background: green;
        color: white;
        border: none;
        border-radius: 5px;
        width: 40px;
        height: 40px;
        font-size: 16px;
        cursor: pointer;
    }
`;

export class KeypadComponent extends HTMLElement {
    private keypadService: KeypadService = new KeypadService();

    private inputValue: string = "";

    public constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    public connectedCallback(): void {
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
            <div class="modal">
                <div class="display">${this.inputValue}</div>
                <div class="keypad">
                    <div><button data-value="7">7</button></div>
                    <div><button data-value="8">8</button></div>
                    <div><button data-value="9">9</button></div>
                    <div><button data-value="4">4</button></div>
                    <div><button data-value="5">5</button></div>
                    <div><button data-value="6">6</button></div>
                    <div><button data-value="1">1</button></div>
                    <div><button data-value="2">2</button></div>
                    <div><button data-value="3">3</button></div>
                </div>
                <div class="action-buttons">
                    <button class="close-button">X</button>
                    <button data-value="0">0</button>
                    <button class="submit-button">Submit</button>
                </div>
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
                        this.inputValue += value;
                        this.updateDisplay();
                        document.dispatchEvent(new CustomEvent("keypadInput", { detail: value }));
                    }
                }
            });
        });

        const closeButton: HTMLButtonElement | null = element.querySelector(".close-button");
        if (closeButton) {
            closeButton.addEventListener("click", () => {
                this.removeKeypad();
            });
        }

        const submitButton: HTMLButtonElement | null = element.querySelector(".submit-button");
        if (submitButton) {
            submitButton.addEventListener("click", async () => {
                const isCodeCorrect: boolean = await this.keypadService.checkCode(this.inputValue);

                if (isCodeCorrect) {
                    console.log("Correct code!");
                    this.removeKeypad();
                }
                else {
                    console.log("Incorrect code!");
                    this.inputValue = "";
                    this.updateDisplay();
                }
            });
        }
    }

    private removeKeypad(): void {
        if (this.shadowRoot) {
            this.shadowRoot.innerHTML = "";
        }
    }

    private updateDisplay(): void {
        const displayElement: HTMLElement | null = this.shadowRoot?.querySelector(".display") ?? null;
        if (displayElement) {
            displayElement.textContent = this.inputValue;
        }
    }
}
