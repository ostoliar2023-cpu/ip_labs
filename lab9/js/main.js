// Завдання 1: var — undefined; let і const — ReferenceError до ініціалізації.
console.log("=== Завдання 1 ===");
(function(){
 console.log(a); // undefined
 var a = 10;
 try { console.log(b); } catch(e){ console.log(e.name, e.message); }
 let b = 20;
 try { console.log(c); } catch(e){ console.log(e.name, e.message); }
 const c = 30;
})();
// Завдання 2: x доступна після if, y та z — ні.
console.log("=== Завдання 2 ===");
function testScope(){
 if(true){var x=5; let y=10; const z=15;}
 console.log(x); // 5
 try {console.log(y);} catch(e){console.log(e.name,e.message);}
 try {console.log(z);} catch(e){console.log(e.name,e.message);}
}
testScope();
console.log("=== Завдання 3 ===");
console.log(5 + "5"); // "55"
console.log("5" - 2); // 3
console.log(true + false); // 1
console.log(null + 1); // 1
console.log(undefined + 1); // NaN
console.log(0 == false); // true
console.log(0 === false); // false
console.log("=== Завдання 4 ===");
const person = {name:"John",age:30};
person.age=31; person.city="New York";
console.log({...person}); // John, 31, New York
try {person={name:"Alice",age:25};} catch(e){console.log(e.name,e.message);} // TypeError
Object.freeze(person);
person.age=40; // не змінюється у нестрогому режимі
console.log({...person}, Object.isFrozen(person)); // 31, true
console.log("=== Завдання 5 ===");
function checkType(value){return typeof value;}
console.log(checkType(10)); // number
console.log(checkType("Hello")); // string
console.log(checkType(null)); // object
