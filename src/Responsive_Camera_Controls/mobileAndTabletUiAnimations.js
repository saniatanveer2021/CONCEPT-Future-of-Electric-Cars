import gsap from "gsap";
export const mobileAndTabletUiAnimations = (masterTimeline, conceptLogoMesh, carIntervalViewMesh, scrollDownAnimationMesh, chargerAnimationMesh, frontLightMesh, backLightMesh, borderAnimationMesh, proximityAlramMesh, childrenRegistry, CameraScrollingAnimation) => {
    if(chargerAnimationMesh && childrenRegistry["Person"] && borderAnimationMesh && proximityAlramMesh){
        chargerAnimationMesh.position.set(-4.6,1.28,0.1);
        chargerAnimationMesh.visible = false;

        childrenRegistry["Person"].position.set(-0.95,-0.15,3.1);

        borderAnimationMesh.position.set(-4.5,-0.4,0);
        borderAnimationMesh.visible = false;

        proximityAlramMesh.position.set(-3.28,0.22,0);
        proximityAlramMesh.visible = false;
    }
    masterTimeline.eventCallback("onUpdate", () => {
        const p = masterTimeline.progress();

        const scrollControlAnimation = (array, start, end, isvisible) => {
            const startPoint = start;
            const endPoint = end;
            const step = (endPoint - startPoint) / array.length;

            array.forEach((element, i) => {
                const isActive = p >= startPoint + step * i && p < endPoint;
                if(isvisible){
                    gsap.to(element, {
                        duration: 0.3,
                        top: isActive ? "0%" : "104.5%",
                        opacity: isActive ? 1 : 0,
                    });
                }else{
                    gsap.to(element, {
                        duration: 0.3,
                        opacity: isActive ? 1 : 0
                    });
                }
            });
        };

        gsap.to(".SectionOneHeadings", {
            opacity: gsap.utils.clamp(0, 1, p < 0.042 ? 1 : 0)
        });
        gsap.to(conceptLogoMesh.material, {
            opacity: gsap.utils.clamp(0, 1, p < 0.056 ? 1 : 0),
            onUpdate: () => conceptLogoMesh.material.needsUpdate = true,
        });

        gsap.to(".SectionTwoFirstHeadings", {
            opacity: gsap.utils.clamp(0, 1, p >= 0.090 && p < 0.125 ? 1 : 0)
        });
        gsap.to(".SectionTwoSecondHeadings", {
            opacity: gsap.utils.clamp(0, 1, p >= 0.125 && p < 0.181 ? 1 : 0)
        });

        gsap.to(".SectionThreeHeadings", {
            opacity: gsap.utils.clamp(0, 1, p >= 0.198 && p < 0.262 ? 1 : 0)
        });

        gsap.to(".SectionFourHeadings", {
            opacity: gsap.utils.clamp(0, 1, p >= 0.311 && p < 0.405 ? 1 : 0)
        });
        gsap.to(carIntervalViewMesh.material, {
            opacity: gsap.utils.clamp(0, 3, p >= 0.311 && p < 0.405 ? 3 : 0),
            onUpdate: () => carIntervalViewMesh.material.needsUpdate = true,
        });

        gsap.to(".SectionFiveHeadings", {
            opacity: gsap.utils.clamp(0, 1, p >= 0.454 && p < 0.507 ? 1 : 0)
        });
        chargerAnimationMesh.visible = p >= 0.454 && p < 0.507 ? true : false;
        childrenRegistry["ChargerSlot"].visible = p >= 0.454 && p < 0.507;
        childrenRegistry["ChargingPlug"].visible = p >= 0.454 && p < 0.507;

        const spans = [".Span1", ".Span2", ".Span3", ".Span4", ".Span5", ".Span6", ".Span7", ".Span8", ".Span9"];
        scrollControlAnimation(spans, 0.600, 0.632, false);

        gsap.to(".SectionSeven", {
            duration: 0.3,
            opacity: gsap.utils.clamp(0, 1, p >= 0.636 && p < 0.761 ? 1 : 0)
        });

        const frames = [".FirstFrame", ".SecondFrame", ".ThirdFrame", ".ForthFrame", ".FifthFrame", ".SixthFrame", ".SeventhFrame", ".EighthFrame", ".NinthFrame"];

        scrollControlAnimation(frames, 0.636, 0.761, true);

        CameraScrollingAnimation.animationTrigger = !(p >= 0.750 && p < 2);
        
        gsap.to(".SectionEightTopHeadings", {
            duration: 0.3,
            opacity: gsap.utils.clamp(0, 1, p >= 0.769 && p < 0.857 ? 1 : 0)
        });
        gsap.to(".SectionEightBottomHeadings", {
            duration: 0.3,
            opacity: gsap.utils.clamp(0, 1, p >= 0.810 && p < 0.857 ? 1 : 0)
        });

        childrenRegistry["Person"].visible = p >= 0.735 && p < 0.857;
        borderAnimationMesh.visible = p >= 0.810 && p < 0.857;
        proximityAlramMesh.visible = p >= 0.810 && p < 0.857;

        childrenRegistry["Poles-White"].visible = p >= 0.0 && p < 0.857;
        childrenRegistry["Poles-White_1"].visible = p >= 0.0 && p < 0.857;
        childrenRegistry["Plants"].visible = p >= 0.0 && p < 0.857;
        
        gsap.to([frontLightMesh.material, backLightMesh.material], {
            opacity: gsap.utils.clamp(0, 0.5, p >= 0.0 && p < 0.865 ? 0.5 : 0)
        });

        gsap.to(".SectionNineHeadings", {
            opacity: gsap.utils.clamp(0, 1, p >= 0.907 && p < 2 ? 1 : 0)
        });

        gsap.to(".SectionTenHeading h5", {
            duration: 0.5,
            top: gsap.utils.clamp(0, 17, p >= 0.998 && p < 1.5 ? 0 : "100%")
        });
    });
};