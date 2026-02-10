 abstract class TakePhoto{// no new objects can be created inside this class
    constructor(
        public cameraMode:string,
        public filter:string
    ){}
    abstract getSepia():void// not providing implementation or definition 
    getReelTime():number{
        return 8;
    }
}
// const bs= new TakePhoto("test","Test")
class Instagram extends TakePhoto{
    constructor( 
        public cameraMode : string,
        public filter:string,
        public burst:number
    ){
        super(cameraMode, filter)
    }
    getSepia():void{
    console.log("sepia")
    }

}
const bs= new Instagram("test","Test",8)
bs.getReelTime()