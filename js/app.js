console.log("Laboratorio 10 listo");

// ===== Ejercicio 3: fetch con .then() =====
fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(res => res.json())
    .then(usuario => console.log("Usuario 1:", usuario.name))
    .catch(error => console.log("Ocurrió un error:", error));