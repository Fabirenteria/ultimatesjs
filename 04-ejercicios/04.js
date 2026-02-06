function imprimirImpares(i) {
    for (let j = 0; j <= i; j++) {
        if (j % 2 !== 0) {
            console.log('impar', j);
        }
    }
}

imprimirImpares(10);