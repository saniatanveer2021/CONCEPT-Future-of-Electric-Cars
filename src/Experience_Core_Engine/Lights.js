import * as THREE from 'three';

export class Lights{
    constructor(scene, lightsTextures){
        this.scene = scene;
        this.lightsTextures = lightsTextures;
        this.hemiSphereLight = new THREE.HemisphereLight("#ffffff", "#222222", 7.0);
        this.addHemiSphereLight();
        this.frontLightMesh = null;
        this.backLightMesh = null;
        this.conceptLogoMesh = null;
        this.carIntervalViewMesh = null;
        this.scrollDownAnimationMesh = null;
        this.chargerAnimationMesh = null;
        this.borderAnimationMesh = null;
        this.proximityAlramMesh = null;
    };
    addHemiSphereLight = () => {
        this.scene.add(this.hemiSphereLight);
    };
    textureMaterial = (color, options = {}, texture, opacityRange,) => {
        const {useDiffuseMap = true} = options;
        return new THREE.MeshStandardMaterial({color: color, ...(useDiffuseMap ? {map: texture} : {alphaMap: texture}), transparent: true, side: THREE.DoubleSide, opacity: opacityRange});
    };
    videoTextureMaterial = (options = {}, texture) => {
        const {useDiffuseMap = true} = options;
        return new THREE.MeshStandardMaterial({...(useDiffuseMap ? {map: texture} : {alphaMap: texture}), transparent: true, side: THREE.DoubleSide, toneMapped: false});
    };
    addDifferentTextures = (width, height, material, position, rotation, options = {}) => {
        const lightMesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
        lightMesh.position.set(...position);
        lightMesh.rotation.set(...rotation);
        this.scene.add(lightMesh);
        if(options.isFrontLight) this.frontLightMesh = lightMesh;
        if(options.isBackLight) this.backLightMesh = lightMesh;
        if(options.isConceptLogo) this.conceptLogoMesh = lightMesh;
        if(options.isCarIntervalView) this.carIntervalViewMesh = lightMesh;
        if(options.isScrollDownAnimation) this.scrollDownAnimationMesh = lightMesh;
        if(options.isChargerAnimation) this.chargerAnimationMesh = lightMesh;
        if(options.isBorderAnimation) this.borderAnimationMesh = lightMesh;
        if(options.isProximityAlram) this.proximityAlramMesh = lightMesh;
        return lightMesh;
    };
};