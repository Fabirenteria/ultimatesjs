const user = { id: 1 };

user.name = 'Nicolas';
user.guardar = function () {
    console.log('Guardando', user.name);
}

user.guardar();

delete user.name;
delete user.guardar;
console.log(user);

// user = 1; // Esto daría error porque es const

const user1 = Object.freeze({ id: 1 }); // No se puede modificar nada
const user2 = Object.seal({ id: 1 }); // Se pueden cambiar valores, pero no agregar/borrar propiedades
user2.name = 'Nico'; // No funciona en seal
user2.id = 2; // Sí funciona en seal
console.log(user2);