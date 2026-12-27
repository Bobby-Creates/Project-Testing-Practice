


export function analyzeArray(x){
  function sumAll(){
        
              let total=  x.reduce((x,y)=> x+ y,0)
              return total / x.length
        
  }
    let object = {
        average: 4,
        min: 1,
        max:1,
        length: 1,
    }
       object.average = sumAll(4)
       object.length= x.length
       object.min = Math.min(...x)
       object.max = Math.max(...x)
       return object

}