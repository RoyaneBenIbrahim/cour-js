for (let i = 1; i <= 50; i++) {
  const divisiblePar3 = i % 3 === 0;
  const divisiblePar5 = i % 5 === 0;

  if (divisiblePar3 !== divisiblePar5) {
    console.log(i);
  }
}