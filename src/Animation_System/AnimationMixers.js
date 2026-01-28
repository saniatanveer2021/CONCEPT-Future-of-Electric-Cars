export class AnimationMixers{
    constructor(modelLoader, cameraScrollingAnimation){
        this.modelLoader = modelLoader;
        this.cameraScrollingAnimation = cameraScrollingAnimation;
    };
    animationExecuter = (deltaTime) => {
        if(this.modelLoader.mixers.length > 0 && this.cameraScrollingAnimation.animationTrigger){
            this.modelLoader.mixers.forEach((object) => {
                object.mixer.timeScale = object.animationSpeed;
                object.mixer.update(deltaTime);
            });
        }
    };
};