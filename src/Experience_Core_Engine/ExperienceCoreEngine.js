import * as THREE from 'three';
import Lenis from 'lenis'
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/all';
import { Camera } from './Camera';
import { Clock } from "../Animation_System/Clock";
import { Sizes } from "../Utils/Sizes";
import { Renderer } from './Renderer';
import { ModelLoader } from "../Loaders_And_Assets/ModelLoader.js";
import { Lights } from "./Lights.js"
import { TextureLoader } from '../Loaders_And_Assets/TextureLoader.js';
import { VideoTextureLoader } from '../Loaders_And_Assets/VideoTextureLoader.js';
import { AnimationMixers } from '../Animation_System/AnimationMixers.js';
import { CameraScrollingAnimation } from '../Animation_System/CameraScrollingAnimation.js';

export class ExperienceCoreEngine{
    constructor(app){
        this.app = app;
        this.scene = new THREE.Scene();
        this.camera = new Camera();
        this.clock = new Clock();
        this.renderer = new Renderer(this.app, this.scene, this.camera.camera);
        this.sizes = new Sizes(this.camera, this.renderer);
        this.initLenis();
        this.init();
    };
    init = async () => {
        this.textureLoader = new TextureLoader();
        const lightsTextures = await this.textureLoader.loadAllTextures();
        this.videoTextureLoader = new VideoTextureLoader();
        const videoTextures = await this.videoTextureLoader.loadAllVideoTextures();
        this.lights = new Lights(this.scene);
        this.modelLoader = new ModelLoader(this.scene, this.lights, lightsTextures, videoTextures);
        await this.modelLoader.loadAllModels();
        this.modelLoader.createCarHeadlights();
        this.videoTextureLoader.play("Charger");
        this.lenis.start();
        this.cameraScrollingAnimation = new CameraScrollingAnimation(this.app, this.camera.camera, this.lights.frontLightMesh, this.lights.backLightMesh, this.lights.conceptLogoMesh, this.lights.carIntervalViewMesh, this.lights.scrollDownAnimationMesh, this.lights.chargerAnimationMesh, this.lights.borderAnimationMesh, this.lights.proximityAlramMesh, this.modelLoader.childrenRegistry);
        this.animationMixers = new AnimationMixers(this.modelLoader, this.cameraScrollingAnimation);
        ScrollTrigger.refresh();
        this.animate();
    };
    
    initLenis() {
        gsap.registerPlugin(ScrollTrigger);
        this.lenis = new Lenis({
            duration: 1.2,           // smoothness (award sites: 1–1.5)
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        this.lenis.stop();

        this.lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => {
            this.lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);
    };

    animate = () => {
        const deltaTime = this.clock.clockElapsedTime();
        this.animationMixers.animationExecuter(deltaTime);
        this.renderer.baseComposerRender();
        window.requestAnimationFrame(this.animate);
    };
}