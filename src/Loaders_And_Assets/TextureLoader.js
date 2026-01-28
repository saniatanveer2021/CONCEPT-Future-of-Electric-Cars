import * as THREE from 'three';
import { textureConfig } from './textureConfig';

export class TextureLoader{
    constructor(){
        this.textureLoader = new THREE.TextureLoader();
        this.textures = {};
    };
    loadTextureAsync = (name, path, option = {}) => {
        return new Promise((resolve, reject) => {
            this.textureLoader.load(path, (texture) => {
                if(option.sRGB && option.flipY && option.center, option.repeat){
                    texture.colorSpace = THREE.SRGBColorSpace;
                    texture.flipY = option.flipY;
                    texture.center.set(option.center.x, option.center.y);
                    texture.repeat.set(option.repeat.x, option.repeat.y);
                };
                this.textures[name] = texture;
                resolve(texture);
            }, undefined, (err) => reject(err));
        });
    };
    loadAllTextures = async () => {
        const promises = textureConfig.map((texture) => this.loadTextureAsync(texture.name, texture.path, texture.options));
        await Promise.all(promises);
        return this.textures;
    };
};