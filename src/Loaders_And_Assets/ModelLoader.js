import * as THREE from 'three';
import { DRACOLoader, GLTFLoader } from 'three/examples/jsm/Addons.js';
import { modelsConfig } from './modelsConfig';
import { UpdateAll3DModels } from '../utils/UpdateAll3DModels';
import { loadingManager } from '../PerLoaderScreen/PreloaderScreen';

export class ModelLoader{
    constructor(scene, lights, lightsTextures, videoTextures){
        this.scene = scene;
        this.lights = lights;
        this.lightsTextures = lightsTextures;
        this.videoTextures = videoTextures;
        this.gltfLoader = new GLTFLoader(loadingManager);
        this.dracoLoader = new DRACOLoader(loadingManager);
        this.dracoLoader.setDecoderPath("draco/");
        this.gltfLoader.setDRACOLoader(this.dracoLoader);
        this.updateAll3DModels = new UpdateAll3DModels(this.childrenRegistry);
    };

    createCarHeadlights = () => {
        this.lights.addDifferentTextures(7, 6, this.lights.textureMaterial("#7C8FA5", {useDiffuseMap: false}, this.lightsTextures.frontLight, 0.5), [-5.95,-0.98,0], [-Math.PI/2,-0.05,-Math.PI/2], {isFrontLight: true});
        this.lights.addDifferentTextures(6, 4, this.lights.textureMaterial("#ff0000", {useDiffuseMap: false}, this.lightsTextures.backLight, 0.5), [3.8,-0.91,0], [-Math.PI/2,0.05,-Math.PI/2], {isBackLight: true});
        this.lights.addDifferentTextures(2.15, 1.25, this.lights.textureMaterial("#ffffff", {useDiffuseMap: false}, this.lightsTextures.ConceptLogo, 1), [0.15,0.57,-0.83], [0,0,0], {isConceptLogo: true});
        this.lights.addDifferentTextures(3.8,2.59, this.lights.textureMaterial("#68ae99", {useDiffuseMap: false}, this.lightsTextures.CarInternalView, 3), [-0.025,0.1,0], [-Math.PI/2,0,0], {isCarIntervalView: true});
        this.lights.addDifferentTextures(0.85, 0.85, this.lights.videoTextureMaterial({useDiffuseMap: true}, this.videoTextures.ScrollDownVideo.texture), [0,-1.1,3], [-Math.PI,0,-Math.PI/2], {isScrollDownAnimation: true});
        this.lights.addDifferentTextures(1.25, 1.25, this.lights.videoTextureMaterial({useDiffuseMap: true}, this.videoTextures.Charger.texture), [-2,1.25,1], [0,Math.PI/2,0], {isChargerAnimation: true});
        this.lights.addDifferentTextures(0.28, 0.12, this.lights.textureMaterial("", {useDiffuseMap: true}, this.lightsTextures.CarLCD, 1), [-0.385,-0.05,-0.016], [0,Math.PI/2,0], {isCarLCD: true});
        this.lights.addDifferentTextures(1.05, 1.14, this.lights.videoTextureMaterial({useDiffuseMap: false}, this.videoTextures.Border.texture), [-4.99,-0.355,0], [0,0.65,0], {isBorderAnimation: true});
        this.lights.addDifferentTextures(0.98, 0.325, this.lights.textureMaterial("", {useDiffuseMap: false}, this.lightsTextures.ProximityAlram, 1), [-3.54,0.22,0], [0,0.3,0], {isProximityAlram: true});
    };

    childrenRegistry = [];
    mixers = [];

    loadModelAsync = (path) => {
        return new Promise((resolve, reject) => {
            this.gltfLoader.load(path, (gltf) => {
                resolve(gltf);
            }, undefined, (err) => reject(err));
        });
    };

    loadAllModels = async () => {
        const promises = modelsConfig.map((element) => this.loadModelAsync(element.path));
        const gltfs = await Promise.all(promises);
        const finalModels = [];
        gltfs.forEach((element, index) => {
            const prsa = modelsConfig[index];
            const model = element.scene;

            model.position.set(...prsa.position);
            model.rotation.set(...prsa.rotation);
            model.scale.set(...prsa.scale);

            if(element.animations.length > 0){
                const animationMixer = new THREE.AnimationMixer(model);
                element.animations.forEach((clip) => {
                    animationMixer.clipAction(clip).play();
                });
                this.mixers.push({mixer: animationMixer, animationSpeed: prsa.animationSpeed});
            };

            model.traverse((child) => {
                if(child.isMesh && child.material.isMeshStandardMaterial) this.childrenRegistry[child.name] = child;
            });

            finalModels.push(model);
        });

        this.updateAll3DModels.updateAllModels();

        finalModels.forEach((element) => this.scene.add(element));
    };
};