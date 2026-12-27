
// Capitalizes first letter by spliting then using Capitalizing then 
// uses replace to change first letter with its Capitalized form

export function capitalize(a){
     
     let splice= a.replace(String(a).split("")[0], String(a).split("")[0].toUpperCase())
       
    return splice
}