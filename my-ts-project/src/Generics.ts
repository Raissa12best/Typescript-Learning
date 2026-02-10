const score:Array<number>=[]
 const names:Array<string>=[]
 function identityOne(val:boolean|number):boolean|number{
   return val;
   
 }
 function identityTwo(val:any):any{
    return val
 }
 function identityThree<Type>(val:Type):Type{// whatever type you pass in it will automatically return that
    return val
 }
 identityThree(true)
 function identityFour<T>(val:T):T{
    return val
 }
 interface Bootle{
    brand:string,
    type:Number,

 }
 identityFour<Bootle>({})