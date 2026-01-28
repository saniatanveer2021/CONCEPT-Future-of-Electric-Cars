import gsap from "gsap";
export const desktopUiAnimations = (masterTimeline, conceptLogoMesh, carIntervalViewMesh, scrollDownAnimationMesh, chargerAnimationMesh, frontLightMesh, backLightMesh, borderAnimationMesh, proximityAlramMesh, childrenRegistry, CameraScrollingAnimation) => {
    if(chargerAnimationMesh && borderAnimationMesh && proximityAlramMesh){
        chargerAnimationMesh.visible = false;
        borderAnimationMesh.visible = false;
        proximityAlramMesh.visible = false;
    };
    masterTimeline.eventCallback("onUpdate", () => {
        const p = masterTimeline.progress();

        const scrollControlAnimation = (array, start, end, isvisible) => {
            const startPoint = start;
            const endPoint = end;
            const step = (endPoint - startPoint) / array.length;

            array.forEach((element, i) => {
                const isActive = p >= startPoint + step * i && p < end;

                if(isvisible){
                    gsap.to(element, {
                        duration: 0.3,
                        top: isActive ? "0%" : "108.5%",
                        opacity: isActive ? 1 : 0
                    });
                }else{
                    gsap.to(element, {
                        duration: 0.3,
                        opacity: isActive ? 1 : 0
                    });
                };
            });
        };

        gsap.to(".SectionOneHeadings", {
            opacity: gsap.utils.clamp(0, 1, p < 0.080 ? 1 : 0)
        });
        gsap.to(conceptLogoMesh.material, {
            opacity: gsap.utils.clamp(0, 1, p < 0.080 ? 1 : 0),
            onUpdate: () => conceptLogoMesh.material.needsUpdate = true,
        });

        gsap.to(".SectionTwoFirstHeadings", {
            opacity: gsap.utils.clamp(0, 1, p >= 0.141 && p < 0.195 ? 1 : 0)
        });
        gsap.to(".SectionTwoSecondHeadings", {
            opacity: gsap.utils.clamp(0, 1, p >= 0.195 && p < 0.265 ? 1 : 0)
        });

        gsap.to(".SectionThreeHeadings", {
            opacity: gsap.utils.clamp(0, 1, p >= 0.282 && p < 0.3215 ? 1 : 0)
        });

        gsap.to(".SectionFourHeadings", {
            opacity: gsap.utils.clamp(0, 1, p >= 0.3835 && p < 0.409 ? 1 : 0)
        });
        gsap.to(carIntervalViewMesh.material, {
            duration: 0.2,
            opacity: gsap.utils.clamp(0, 3, p >= 0.3835 && p < 0.409 ? 3 : 0),
            onUpdate: () => carIntervalViewMesh.material.needsUpdate = true,
        });

        gsap.to(".SectionFiveHeadings", {
            opacity: gsap.utils.clamp(0, 1, p >= 0.468 && p < 0.490 ? 1 : 0)
        });
        chargerAnimationMesh.visible = p >= 0.468 && p < 0.491 ? true : false;
        childrenRegistry["ChargerSlot"].visible = p >= 0.468 && p < 0.491;
        childrenRegistry["ChargingPlug"].visible = p >= 0.468 && p < 0.491;

        const spans = [".Span1", ".Span2", ".Span3", ".Span4", ".Span5", ".Span6", ".Span7", ".Span8", ".Span9"];

        scrollControlAnimation(spans, 0.583, 0.613, false);

        gsap.to(".SectionSeven", {
            duration: 0.3,
            opacity: gsap.utils.clamp(0, 1, p >= 0.625 && p < 0.775 ? 1 : 0)
        });

        const frames = [".FirstFrame", ".SecondFrame", ".ThirdFrame", ".ForthFrame", ".FifthFrame", ".EighthFrame", ".SixthFrame", ".SeventhFrame", ".NinthFrame"];

        scrollControlAnimation(frames, 0.625, 0.775, true);

        CameraScrollingAnimation.animationTrigger = !(p >= 0.760 && p < 2);

        gsap.to(".SectionEightTopHeadings", {
            duration: 0.3,
            opacity: gsap.utils.clamp(0, 1, p >= 0.782 && p < 0.8565 ? 1 : 0)
        });
        gsap.to(".SectionEightBottomHeadings", {
            duration: 0.3,
            opacity: gsap.utils.clamp(0, 1, p >= 0.828 && p < 0.8565 ? 1 : 0)
        });

        childrenRegistry["Person"].visible = p >= 0.723 && p < 0.8565;
        borderAnimationMesh.visible = p >= 0.828 && p < 0.8565 ? true : false;
        proximityAlramMesh.visible = p >= 0.828 && p < 0.8565 ? true : false;

        childrenRegistry["Poles-White"].visible = p >= 0.0 && p < 0.8565;
        childrenRegistry["Poles-White_1"].visible = p >= 0.0 && p < 0.8565;
        childrenRegistry["Plants"].visible = p >= 0.0 && p < 0.8565;

        gsap.to([frontLightMesh.material, backLightMesh.material], {
            opacity: gsap.utils.clamp(0, 0.5, p >= 0.0 && p < 0.871 ? 0.5 : 0)
        });

        gsap.to(".SectionNineHeadings", {
            opacity: gsap.utils.clamp(0, 1, p >= 0.92 && p < 2 ? 1 : 0)
        });

        gsap.to(".SectionTenHeading h5", {
            duration: 0.5,
            top: gsap.utils.clamp(0, 17, p >= 0.998 && p < 1.5 ? 0 : "100%")
        });
    });
};