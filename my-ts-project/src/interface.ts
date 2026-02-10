interface User{
 readonly id:number,
 email:string|number,
 userId:number,
 googleId?:string
 startTrail():string
 getCoupon(name:string,value:number):number
}
interface User{
    githubToken:string
}
interface Admin extends User{
    role:"admin"|"ta"|"learner";
}
const best:User={
id:45,email:"bestraissa20@gmail.com",userId:4555,githubToken:"github",
startTrial:(): string => "trail started"
}