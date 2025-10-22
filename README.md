

# 🛠️ Proyecto Node.js: Cliente CLI para Fake Store API

Este proyecto es una herramienta en línea de comandos (CLI) desarrollada en **Node.js**,que permite realizar distintas 
peticiones HTTP a la [Fake Store API](https://fakestoreapi.com) 📡. Es ideal para aprender cómo interactuar 
con una API REST usando JavaScript moderno y trabajar con diferentes métodos HTTP (GET, POST, DELETE).

---

## 🚀 Funcionalidades

Este CLI permite ejecutar los siguientes métodos sobre el recurso `products`:

- 🔍 **GET**: Obtiene todos los productos o uno específico por ID.
- ➕ **POST**: Crea un nuevo producto especificando título, precio y categoría.
- ❌ **DELETE**: Elimina un producto por su ID.

También corrige automáticamente errores comunes al escribir el recurso, como `producs` → `products`.

---

## 📦 Cómo usar

1. Clona el repositorio o copia el archivo `index.js`.
2. Asegúrate de tener Node.js instalado en tu sistema.
3. Agrega el siguiente script al archivo `package.json`:

```json
"scripts": {
  "start":"node index.js"
}
