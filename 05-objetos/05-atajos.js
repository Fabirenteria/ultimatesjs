let obj = {};
let obj2 = new Object();

/**
 * new String("");
 * new Number(1);
 * new Boolean(true);
 * new Array();
 * new Function();
 */

function Usuario() {
    this.name = "Chanchito feliz";
}
let user = new Usuario();
console.log(user.constructor);

const s1 = "1 + 1";
const s2 = new String("1 + 1");
console.log(s2.valueOf());