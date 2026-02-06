const array = [2, 5, 7, 15, -5, -100, 55];

function getMinMax(arr) {
    let min = arr[0];
    let max = arr[0];
    
    for (let numero of arr) {
        min = (min < numero) ? min : numero;
        max = (max > numero) ? max : numero;
    }
    return [min, max];
}

let numeros = getMinMax(array);
console.log(numeros); // [-100, 55]