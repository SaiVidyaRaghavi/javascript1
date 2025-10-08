function factorial(n) {
  if (n === 0 || n === 1) {
    console.log(1);
  } else {
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    console.log(result);
  }
}