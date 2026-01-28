import {ExperienceCoreEngine} from "./Experience_Core_Engine/ExperienceCoreEngine";

const experienceCoreEngineClass = new ExperienceCoreEngine(document.getElementById("app"));

const audio = new Audio("Experience-Music/experience-music.mp3");
audio.loop = true;
const audioButton = document.querySelector(".AudioButton");
let isPlaying = false;

audioButton.addEventListener("click", () => {
    isPlaying = !isPlaying;
    if(isPlaying){
        audio.currentTime = 0;
        audio.play().catch(() => {
            isPlaying = false;
        });
    } else {
        audio.currentTime = 0;
        audio.pause();
    };
});