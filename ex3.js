function factorial(n)
 {
    if (n < 0){

         return "Error: Negative numbers don't have factorial"; 
    }
    if (n === 0 || n === 1)
    {
         return 1; 
    }
    else{
        return n * factorial(n - 1);
     }
}
console.log(factorial(5));  
