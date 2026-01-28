import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

export const masterTimeline = (app) => {
    const section = document.getElementsByClassName("InternalWrapper");
    return gsap.timeline({
        scrollTrigger: {
            trigger: app,
            start: "top top",
            end: () => "+=" + (section.length * window.innerHeight * 8.6),
            scrub: 1,
            scroller: document.body
        }
    });
};