import gsap from "gsap";
import { masterTimeline } from "../Responsive_Camera_Controls/MasterScrollTimeline";
import { desktopCameraTimeline } from "../Responsive_Camera_Controls/desktopCameraTimeline";
import { mobileAndTabletCameraTimeline } from "../Responsive_Camera_Controls/mobileAndTabletCameraTimeline";
import { mobileAndTabletUiAnimations } from "../Responsive_Camera_Controls/mobileAndTabletUiAnimations";
import { desktopUiAnimations } from "../Responsive_Camera_Controls/desktopUiAnimations";

export class CameraScrollingAnimation{
    constructor(app, camera, frontLightMesh, backLightMesh, conceptLogoMesh, carIntervalViewMesh, scrollDownAnimationMesh, chargerAnimationMesh, borderAnimationMesh, proximityAlramMesh, childrenRegistry){
        this.app = app;
        this.camera = camera;
        this.frontLightMesh = frontLightMesh;
        this.backLightMesh = backLightMesh;
        this.conceptLogoMesh = conceptLogoMesh;
        this.scrollDownAnimationMesh = scrollDownAnimationMesh;
        this.chargerAnimationMesh = chargerAnimationMesh;
        this.carIntervalViewMesh = carIntervalViewMesh;
        this.borderAnimationMesh = borderAnimationMesh;
        this.proximityAlramMesh = proximityAlramMesh;
        this.childrenRegistry = childrenRegistry;
        this.animationTrigger = true;
        this.masterTimeline = masterTimeline(this.app);
        this.adjustCameraResponsiveControls();
    };
    adjustCameraResponsiveControls = () => {
        const gsapMatchMedia = gsap.matchMedia();
        gsapMatchMedia.add({isMobile: "(max-width: 767px)", isTablet: "(min-width: 768px) and (max-width: 990px)", isDesktop: "(min-width: 991px)"}, (context) => {
            let {isMobile, isTablet, isDesktop} = context.conditions;
            if(isMobile || isTablet){
                const cameraTL = mobileAndTabletCameraTimeline(this.camera);
                this.masterTimeline.add(cameraTL);
                cameraTL.add(mobileAndTabletUiAnimations(this.masterTimeline, this.conceptLogoMesh, this.carIntervalViewMesh, this.scrollDownAnimationMesh, this.chargerAnimationMesh, this.frontLightMesh, this.backLightMesh, this.borderAnimationMesh, this.proximityAlramMesh, this.childrenRegistry, this));
            };
            if(isDesktop){
                const cameraTL = desktopCameraTimeline(this.camera);
                this.masterTimeline.add(cameraTL);
                cameraTL.add(desktopUiAnimations(this.masterTimeline, this.conceptLogoMesh, this.carIntervalViewMesh, this.scrollDownAnimationMesh, this.chargerAnimationMesh, this.frontLightMesh, this.backLightMesh, this.borderAnimationMesh, this.proximityAlramMesh, this.childrenRegistry, this));
            }
        });
    };
};