import * as THREE from 'three';
import { videoTextureConfig } from './videoTextureConfig';

export class VideoTextureLoader {
    constructor(){
        this.videos = {};
    };
    loadVideosAsync = (name, path, options = {}) => {
        return new Promise((resolve) => {
            const videoElement = document.createElement("video");
            videoElement.src = path;
            videoElement.crossOrigin = "anonymous";
            videoElement.playsInline = true;
            videoElement.autoplay = true;
            videoElement.muted = options.muted ?? true;
            videoElement.loop = options.loop ?? true;
            videoElement.preload = options.preload ?? "metadata";
            
            const texture = new THREE.VideoTexture(videoElement);
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.generateMipmaps = false;

            this.videos[name] = {videoElement, texture};
            resolve(texture);
        });
    };
    loadAllVideoTextures = async () => {
        const promises = videoTextureConfig.map((videoTexture) => this.loadVideosAsync(videoTexture.name, videoTexture.path, videoTexture.options));
        await Promise.all(promises);
        return this.videos;
    };
    play = (name) => {
        const v = this.videos[name]?.videoElement;
        if(v && v.paused) v.play();
    };
    pause = (name) => {
        const v = this.videos[name]?.videoElement;
        if(v && !v.paused) v.pause();
    };
};