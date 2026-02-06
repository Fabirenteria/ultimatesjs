let i = 0;
while (i <= 6) {
  i++;
  if (i === 2) {
    continue; // salta el numero 2
  }
  console.log("numero", i);
  if (i === 4) {
    break; // rompe el ciclo cuando i es 4
  }   
}