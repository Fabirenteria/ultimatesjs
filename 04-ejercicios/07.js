function precioCompleto(precio, impuesto) {
    return precio + (precio * impuesto);
}

let resultado = precioCompleto(19.90, 0.15); // 15% de impuesto
console.log(resultado); // 22.885