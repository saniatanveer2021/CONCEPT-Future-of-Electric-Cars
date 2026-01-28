export class Sizes{
    constructor(camera, renderer){
        this.camera = camera;
        this.renderer = renderer;

        this.resizing();
        setTimeout(() => this.resizing(), 1000);
        window.addEventListener("resize", this.resizing);
        window.addEventListener("orientationchange", () => {
            setTimeout(() => this.resizing(), 300);
        });
    };
    resizing = () => {
        this.camera.cameraResizing();
        this.renderer.rendererResizing();
        // console.log("Resizing");
    };
};