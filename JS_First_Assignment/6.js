function sumN(n) {
    let sum = 0, i = 1;
    do {
        sum += i;
        i++;
    } while (i <= n);
    return sum;
}
console.log(sumN(5));
