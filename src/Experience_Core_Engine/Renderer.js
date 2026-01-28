import * as THREE from 'three';
import { EffectComposer, RenderPass, SSAARenderPass } from 'three/examples/jsm/Addons.js';

export class Renderer{
    constructor(app, scene, camera){
        this.app = app;
        this.scene = scene;
        this.camera = camera;
        this.renderer = new THREE.WebGLRenderer({antialias: true, powerPreference: "high-performance"});
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 0.8;
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.physicallyCorrectLights = true;
        this.app.appendChild(this.renderer.domElement);

        this.baseComposer = new EffectComposer(this.renderer);
        this.baseComposer.addPass(new RenderPass(this.scene, this.camera));

        this.ssaaRenderPass = new SSAARenderPass(this.scene, this.camera);
        this.ssaaRenderPass.unbiased = true;
        this.ssaaRenderPass.sampleLevel = 3;
        this.baseComposer.addPass(this.ssaaRenderPass);
    };
    rendererResizing = () => {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        this.baseComposer.setSize(window.innerWidth, window.innerHeight);
        this.baseComposer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    baseComposerRender = () => {
        this.baseComposer.render();
    };
};