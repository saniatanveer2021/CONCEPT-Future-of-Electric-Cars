import gsap from "gsap";

export const desktopCameraTimeline = (camera) => {
    camera.position.set(0,0,7.5);
    const tl = gsap.timeline();

    tl.to({x: 0, y: 0, z: 7.5, lookX: 0, lookY: 0, lookZ: 0}, {
        y: -0.2,
        z: 5.5,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({}, {duration: 0.5})
    .to({x: 0, y: -0.2, z: 5.5, lookX: 0, lookY: 0, lookZ: 0}, {
        x: -4,
        y: 0.1,
        z: 3,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({x: -4, y: 0.1, z: 3, lookX: 0, lookY: 0, lookZ: 0}, {
        x: -6,
        z: 0,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({x: -6, y: 0.1, z: 0, lookX: 0, lookY: 0, lookZ: 0}, {
        x: -8,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({}, {duration: 1})
    .to({angle: 0, x: -8, y: 0.1, z: 0, lookX: 0, lookY: 0, lookZ: 0}, {
        angle: -Math.PI/2,
        y: -8,
        duration: 2,
        onUpdate: function(){
            camera.position.set(-8 * Math.cos(this.targets()[0].angle), -8 * Math.sin(this.targets()[0].angle), this.targets()[0].z);
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({angle: 0, x: - 8 * Math.cos(-Math.PI/2), y: - 8 * Math.sin(-Math.PI/2), z: 0, lookX: 0, lookY: 0, lookZ: 0}, {
        angle: - Math.PI/2,
        x: -0.01,
        y: 6,
        z: -0.01,
        lookX: 0,
        lookY: 0.01,
        lookZ: 0,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x * Math.cos(this.targets()[0].angle), this.targets()[0].y, this.targets()[0].z * Math.sin(this.targets()[0].angle));
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({}, {duration: 1})
    .to({angle: 0, x: -0.01 * Math.cos(-Math.PI/2), y: 6, z: -0.01 * Math.sin(-Math.PI/2), lookX: 0, lookY: 0.01}, {
        angle: - Math.PI/2,
        x: -1.88,
        y: -0.25,
        z: 1.8,
        lookX: -0.01,
        lookY: 0.6,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x * this.targets()[0].angle, this.targets()[0].y, this.targets()[0].z);
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, 0);
        }
    })
    .to({}, {duration: 1})
    .to({x: -1.88 * (-Math.PI/2), y: -0.25, z: 1.8, lookX: -0.01, lookY: 0.6}, {
        x: 8,
        y: 1.3,
        z: 0,
        lookX: 0,
        lookY: 0.5,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, 0);
        }
    })
    .to({}, {duration: 1})
    .to({x: 8, y: 1.3, z: 0, lookX: 0, lookY: 0.5, lookZ: 0}, {
        x: 0.2,
        y: -0.035,
        z: 0.003,
        lookX: -1,
        lookY: 0,
        lookZ: 0,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({}, {duration: 5})
    .to({angle: 0, x: 0.2, y: -0.035, z: 0.003, lookX: -1, lookY: 0, lookZ: 0}, {
        angle: Math.PI/2,
        x: -1.5,
        y: 0.3,
        z: 3.3,
        lookX: -2.2,
        lookY: -0.18,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x + Math.sin(this.targets()[0].angle), this.targets()[0].y, this.targets()[0].z);
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, 0);
        }
    })
    .to({}, {duration: 1})
    .to({x: -1.5 + Math.sin(Math.PI/2), y: 0.3, z: 3.3, lookX: -2.2, lookY: -0.18}, {
        x: 0,
        y: 0.8,
        z: 7.8,
        lookX: 0,
        lookY: -0.15,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, 0);
        }
    })
    .to({}, {duration: 1})
    .to({angle: 0, x: 0, y: 0.8, z: 7.8, lookY: -0.15}, {
        angle: Math.PI*2,
        y: 0,
        z: 7.5,
        lookY: 0,
        duration: 2,
        onUpdate: function(){
            camera.position.set(7.5 * Math.sin(this.targets()[0].angle), this.targets()[0].y, this.targets()[0].z * Math.cos(this.targets()[0].angle));
            camera.lookAt(0, this.targets()[0].lookY, 0);
        }
    });

    return tl;
};