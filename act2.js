// 1. Saca por consola todo el contenido del body sin utilizar ningún método de document
console.log(document.body.innerHTML);
// 2. Saca por consola el texto del elemento #titulo sin utilizar ningún método de document
console.log(window.titulo.textContent);
// 3. Saca el contenido del tercer li usando el método querySelector
console.log(document.querySelector('li:nth-child(3)').textContent);
// 4. Saca el contenido del tercer li usando el método querySelectorAll
console.log(document.querySelectorAll('li')[2].textContent);
// 5. Que ocurre cuando se ejecuta este comando. ¿Por qué?
// let elementos = document.querySelector('li');
// elementos[2].remove();

// 6. Que ocurre cuando se ejecuta este comando. ¿Por qué?
// let lista = document.querySelectorAll('ul');
// lista.remove();
"querySelector solo devuelve el primer elemento que coincide con el selector, no una lista."

// 7. Accede a la lista ul y borra el segundo de sus hijos, utilizando su propiedad children
// let lista = document.querySelector('ul');------- resposta
// lista.children[1].remove();------- resposta
"Los NodeList no tienen el método.remove()"

// 8. Accede a la lista ul y borra el segundo de sus hijos, utilizando su propiedad childNodes
let lista = document.querySelector('ul');
lista.childNodes[1].remove();


// 9. Completa este código para que se ponga de color azul el hermano siguiente al primer elemento de la lista
// let elemento = document.querySelector('li:first-child');
let elemento = document.querySelector('li:first-child');
elemento.nextElementSibling.style.color = "blue";
// 10. Completa este código para que se pongan de color azul él y todos sus hermanos
// let elemento = document.querySelector('li:first-child');
// // elemento.parentElement.style.color = "blue";
let elemento = document.querySelector('li:first-child');
elemento.parentElement.style.color = "blue";

// 11. ¿Por qué no podemos acceder así al atributo 'tema' del #título?
// let titulo = document.querySelector('#titulo');
// console.log(titulo.tema);
"Porque tema es un atributo personalizado"
// 12. Saca por consola el valor del atributo 'tema' del #título
console.log(document.querySelector('#titulo').getAttribute('tema'));
// 13. Añade al título el atributo 'cfgs' con valor 'daw'
document.querySelector('#titulo').setAttribute('cfgs', 'daw');
// 14. Cambia el id del h3 sin utilizar el método setAttribute
document.querySelector('h3').id = "nuevoId";
// 15. ¿Este código añade correctamente la classe 'elem' a los elementos de la lista?
// let elementos = document.querySelectorAll('.item');
// for (let elemento of elementos){
//     console.log(elemento.className);
//     elemento.className = "elem";
//     console.log(elemento.className);
// }
"Al usar elemento.className = elem, estás sobrescribiendo todas las clases anteriores."
// 16. Añade correctamente a los elementos de la lista la clase "item"
let elementos = document.querySelectorAll('li');
elementos.forEach(el => el.classList.add("item"));

// 17. ¿Es correcta la salida por consola?
// let primerElemento= document.querySelectorAll('.item')[0];
// primerElemento.classList.add("elem");
// console.log(primerElemento.className);
"Sí"

// 18. Añade un Cuarto Elemento al final de la lista
// let lista = document.querySelector('ul');
let list= document.querySelector('ul');
let nuevo = document.createElement('li');
nuevo.textContent = "Cuarto Elemento";
lista.appendChild(nuevo);

// 19. Añade un Elemento Cero al principio de la lista
// let lista = document.querySelector('ul');
let lis = document.querySelector('ul');
let cero = document.createElement('li');
cero.textContent = "Elemento Cero";
lista.prepend(cero);
// 20. Duplica el Tercer Elemento a continuación de éste en la lista
// let tercerElemento = document.querySelector("li:nth-child(3)");
let tercerElemento = document.querySelector("li:nth-child(3)");
let clon = tercerElemento.cloneNode(true);
tercerElemento.after(clon);
console.log(document.body.children[1].children[0].nextElementSibling)