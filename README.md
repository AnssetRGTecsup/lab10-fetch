# Laboratorio 10

## Ejercicio 1 - Creación del proyecto

## Ejercicio 2 - Conexión a Dirección API

> **API** stands for **Application Programming Interface**—a set of rules and protocols that lets different software programs communicate and share data with each other. It acts as a messenger or contract between two systems, defining how one program asks for information or actions and how the other responds

Abrir APIs públicas en el navegador

[Site 1](https://jsonplaceholder.typicode.com/users)

![Users](src/Screenshot_Users.PNG)

[Site 2](https://jsonplaceholder.typicode.com/users/1)

![Users](src/Screenshot_User_1.PNG)


## Ejercicio 3 - Pedir datos con fetch y .then()

```js
// ===== Ejercicio 3: fetch con .then() =====
fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(res => res.json())
    .then(usuario => console.log("Usuario 1:", usuario.name))
    .catch(error => console.log("Ocurrió un error:", error));
```

![Ejercicio3_evidencia](src/Screenshot_Ejercicio3.PNG)

## Ejercicio 4- Pedir datos con async/await
```js
// ===== Ejercicio 4: async/await =====
async function cargarUsuario() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users/2");
    const usuario = await res.json();
    console.log("Usuario 2:", usuario.name);
}

cargarUsuario();
```

![Ejercicio4_evidencia](src/Screenshot_Ejercicio4.PNG)

## Ejercicio 5 - Controlar errores con try/catch

```js
// ===== Ejercicio 5: try/catch =====
async function probarError() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/usuarios");
        if (!res.ok) throw new Error("No se encontró la información");
        const datos = await res.json();
        console.log("Datos recibidos:", datos);
    } catch (error) {
        console.log("Ocurrió un error:", error.message);
    }
}

probarError();
```

![Ejercicio5_1_evidencia](src/Screenshot_Ejercicio5_1.PNG)
![Ejercicio5_2_evidencia](src/Screenshot_Ejercicio5_2.PNG)

## Ejercicio 6 - Mostrar los datos en la página

```js
// ===== Ejercicio 6: mostrar en la página =====
async function mostrarUsuarios() {
    const lista = document.querySelector("#lista");
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const usuarios = await res.json();
        lista.innerHTML = usuarios
        .map(u => `<li>${u.name} - ${u.email}</li>`)
        .join("");
    } catch (error) {
        lista.innerHTML = "<li>No se pudo cargar la información</li>";
    }
}
mostrarUsuarios();
```

![Ejercicio6_evidencia](src/Screenshot_Ejercicio6.PNG)

## Tarea

[Readme de la Tarea](Tarea/TAREA.md)