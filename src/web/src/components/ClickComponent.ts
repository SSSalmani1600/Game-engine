class ClickableImage extends HTMLElement {
    private imgElement: HTMLImageElement;
    private wrapper: HTMLDivElement;

    public constructor() {
        super();
        this.attachShadow({ mode: "open" });

        this.wrapper = document.createElement("div");
        this.wrapper.style.position = "relative";
        this.wrapper.style.display = "inline-block";

        this.imgElement = document.createElement("img");
        this.imgElement.style.display = "block";
        this.imgElement.style.cursor = "pointer";
        this.imgElement.src = this.getAttribute("src") || "";
        this.imgElement.alt = this.getAttribute("alt") || "clickable image";

        this.imgElement.addEventListener("click", () => {
            const link: string | null = this.getAttribute("link");
            if (link) {
                window.open(link, "_blank");
            }
            else {
                this.dispatchEvent(new CustomEvent("image-clicked", {
                    detail: { src: this.imgElement.src },
                    bubbles: true,
                    composed: true,
                }));
            }
        });
    }
}
