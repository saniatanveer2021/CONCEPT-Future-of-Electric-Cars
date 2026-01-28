import * as THREE from 'three';
import gsap from "gsap";

const preloaderscreen = document.querySelector(".Preloaderscreen");
let videoStart = false;
const preloaderVideo = document.querySelector(".IntroVideo");
export const loadingManager = new THREE.LoadingManager(
    () => {
        gsap.to(preloaderscreen, {
            delay: 3,
            opacity: 0,
            onComplete: () => {
                preloaderscreen.style.display = "none";
            }
        });
    },
    () => {
        if(!videoStart){
            videoStart = true;
            preloaderVideo.currentTime = 0;
            preloaderVideo.play();
        };
    },
);