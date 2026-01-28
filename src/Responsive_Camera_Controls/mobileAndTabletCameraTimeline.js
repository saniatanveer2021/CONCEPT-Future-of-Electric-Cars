import gsap from "gsap";

export const mobileAndTabletCameraTimeline = (camera) => {
    camera.position.set(0,0.5,17);
    camera.lookAt(0,0,0);
    const tl = gsap.timeline();

    tl.to({x: 0, y: 0.5, z: 17, lookX: 0, lookY: 0, lookZ: 0}, {
        z: 12,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({x: 0, y: 0.5, z: 12, lookX: 0, lookY: 0, lookZ: 0}, {
        x: -10,
        y: 0,
        z: 3,
        lookY: 0.5,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({x: -10, y: 0, z: 3, lookX: 0, lookY: 0.5, lookZ: 0}, {
        x: -14.5,
        z: 0,
        lookY: 0.6,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
            camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({}, {duration: 2})
    .to({angle: 0, x: -14.5, y: 0, z: 0, lookX: 0, lookY: 0.6, lookZ: 0}, {
        angle: - Math.PI/2,
        lookY: 0,
        duration: 2,
        onUpdate: function(){
        camera.position.set(- 14.5 * Math.cos(this.targets()[0].angle), - 18.5 * Math.sin(this.targets()[0].angle), this.targets()[0].z);
        camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({}, {duration: 1})
    .to({angle: 0, y: - 18.5 * Math.sin(-Math.PI/2), lookX: 0, lookY: 0, lookZ: 0}, {
        angle: -Math.PI/2,
        duration: 2,
        onUpdate: function(){
        camera.position.set(- 0.01 * Math.cos(this.targets()[0].angle), this.targets()[0].y, - 0.01 * Math.sin(this.targets()[0].angle));
        camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({}, {duration: 4})
    .to({angle: 0, x: - 0.01 * Math.cos(-Math.PI/2), y: 18.5, z: - 0.01 * Math.sin(-Math.PI/2), lookX: 0, lookY: 0, lookZ: 0}, {
        angle: -Math.PI/2,
        x: 5,
        y: -0.4,
        z: 2.5,
        duration: 2,
        lookX: 0.2,
        lookY: 0.4,
        lookZ: 0.5,
        onUpdate: function(){
        camera.position.set(- this.targets()[0].x * Math.sin(this.targets()[0].angle), this.targets()[0].y, this.targets()[0].z + Math.cos(this.targets()[0].angle));
        camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({}, {duration: 2})
    .to({x: 5, y: -0.4, z: 2.5, lookX: 0.2, lookY: 0.4, lookZ: 0.5}, {
        x: 17,
        y: 2.5,
        z: 0,
        lookX: 0,
        lookY: 0.8,
        lookZ: 0,
        duration: 2,
        onUpdate: function(){
        camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
        camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({}, {duration: 2})
    .to({x: 17, y: 2.5, z: 0, lookX: 0, lookY: 0.8, lookZ: 0}, {
        x: 0.46,
        y: 0.1,
        z: 0,
        lookX: -0.5,
        lookY: -0.05,
        duration: 2,
        onUpdate: function(){
        camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
        camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({}, {duration: 5})
    .to({x: 0.46, y: 0.1, z: 0, lookX: -0.5, lookY: -0.05}, {
        x: 1.1,
        y: 1,
        z: 8.5,
        lookX: -3,
        lookY: -0.015,
        duration: 2,
        onUpdate: function(){
            camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
            camera.lookAt(-3, -0.445, 0);
        }
    })
    .to({}, {duration: 2})
    .to({x: 1.1, y: 1, z: 8.5, lookX: -3, lookY: -0.445, lookZ: 0}, {
        x: 0,
        y: 1,
        z: 17,
        lookX: 0,
        lookY: 0,
        lookZ: 0,
        duration: 2,
        onUpdate: function(){
        camera.position.set(this.targets()[0].x, this.targets()[0].y, this.targets()[0].z);
        camera.lookAt(this.targets()[0].lookX, this.targets()[0].lookY, this.targets()[0].lookZ);
        }
    })
    .to({}, {duration: 2})
    .to({angle: 0, y: 1}, {
        angle: -Math.PI*2,
        y: 0,
        duration: 2,
        onUpdate: function(){
        camera.position.set(- 17.0 * Math.sin(this.targets()[0].angle), this.targets()[0].y, 17.0 * Math.cos(this.targets()[0].angle));
        camera.lookAt(0,0,0);
        }
    });
    
    return tl;
};