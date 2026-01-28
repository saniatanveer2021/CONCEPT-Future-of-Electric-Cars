import * as THREE from 'three';

export class Clock{
    constructor(){
        this.clock = new THREE.Clock();
        this.previousTime = 0;
    };
    clockElapsedTime = () => {
        const elapseTime = this.clock.getElapsedTime();
        const deltaTime = elapseTime - this.previousTime;
        this.previousTime = elapseTime;
        return deltaTime;
    };
};