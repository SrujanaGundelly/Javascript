function double(x)
 {
    return x * 2;
}
function square(x)
 {
    return x * x;
}
function compose(f, g, value)
 {
    return f(g(value)); 
}
console.log(compose(double, square, 3)); 
console.log(compose(square, double, 3)); 
