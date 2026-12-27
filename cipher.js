/**
 * This cipher works by spliting a input comparing that input to an alphabet
 * or Special Character array and then replacing each value with their own individual shifted ones
 *
 * 
 */








export function caesarCipher(x, num){
     const alphabet = ("abcdefghijklmnopqrstuvwxyz").split("")
 const specialChar =("!~@#$%^&*()_+=:;?></,.[]{}\|1234567890").split("")
     let count = num
  if(num > alphabet.length){
           
            num = (num % alphabet.length)
           }

let vault = []

    let matchx = x.split("")
  
  matchx.forEach(b => {
    
    let bo= String(b.toLowerCase()).replace(b.toLowerCase(), alphabet[alphabet.indexOf(b)+num])
      
    //Looks for a letter that loops back and is Capital
    if (alphabet[num+alphabet.indexOf(b.toLowerCase())] == undefined && x === x.toUpperCase()){
       
         let num2 =(alphabet.indexOf(String(b).toLowerCase()) -alphabet.length ) + num
         bo = String(b.toLowerCase()).replace(b.toLowerCase(), alphabet[num2].toUpperCase())
        
          vault.push(bo)
    }   
    

    if( alphabet[num+alphabet.indexOf(b.toLowerCase())] == undefined  && x !== x.toUpperCase()){
        
           let num2 =(alphabet.indexOf(String(b).toLowerCase()) -alphabet.length ) + num
          
          
           bo = String(b.toLowerCase()).replace(b.toLowerCase(), alphabet[num2])
          
            
          
             
            
         }
   if(b === alphabet.find((x)=> x === b && b !== b.toUpperCase()  )){
             
  
      
    
      vault.push(bo)
      
       
           
    }

      
    
        else if(b === specialChar.find((x)=> x === b ) || b === " "){
            vault.push(b)
            
        }
    else if (b == b.toUpperCase() && b !== specialChar.find((x)=> x === b ) && alphabet[num+alphabet.indexOf(b.toLowerCase())] !== undefined){
      
           
           vault.push((b.replace(b, alphabet[alphabet.indexOf(String(b).toLowerCase())+num])).toUpperCase())
        
    }
  
});
  
   return vault.join("")
}
