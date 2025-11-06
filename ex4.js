function filterEven(numbers)
 {
    return numbers.filter(function(num)
     {
        return num % 2 === 0;
    });
}

console.log(filterEven([60,29,20,35,40,12])); 
