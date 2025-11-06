function fibRecursive(n) 
{
    if (n <= 1) 
    {
    return n;
    }
    else
    {
    return fibRecursive(n - 1) + fibRecursive(n - 2);
    }
}
function fibIterative(n)
 {
    if (n <= 1)
    {
         return n;
    }
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++)
     {
        let temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}
let n=5
console.log(fibRecursive(n))
console.log(fibIterative(n))
