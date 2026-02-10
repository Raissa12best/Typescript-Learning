"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class TakePhoto {
    cameraMode;
    filter;
    constructor(cameraMode, filter) {
        this.cameraMode = cameraMode;
        this.filter = filter;
    }
    getReelTime() {
        return 8;
    }
}
// const bs= new TakePhoto("test","Test")
class Instagram extends TakePhoto {
    cameraMode;
    filter;
    burst;
    constructor(cameraMode, filter, burst) {
        super(cameraMode, filter);
        this.cameraMode = cameraMode;
        this.filter = filter;
        this.burst = burst;
    }
    getSepia() {
        console.log("sepia");
    }
}
const bs = new Instagram("test", "Test", 8);
bs.getReelTime();
//# sourceMappingURL=abstractClass.js.map