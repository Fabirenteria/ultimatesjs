// { id: 1, recuperarClave: function(){} }
function Usuario() {
    this.id = 1;
    this.recuperarClave = function () { // Métodos en constructores
        console.log('recuperando clave...');
    }
}

let usuario = new Usuario();

console.log(usuario);