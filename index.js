
let args = process.argv.slice(2)
let method = args[0]
let resource = args[1]
let extra = args.slice(2)

if (!method || !resource) {
  console.log("Usa: npm start <METHOD> <RESOURCE> [datos]")
  process.exit()
}

method = method.toUpperCase()
resource = resource.toLowerCase()

// Corrección de errores comunes en el recurso
if (resource === "producs") {
  resource = "products"
}

let base = "https://fakestoreapi.com"

// --- GET ---
if (method === "GET") {
  fetch(`${base}/${resource}`)
    .then(r => r.json())
    .then(d => console.log(d))
    .catch(e => console.error("Error al hacer GET:", e))
}

// --- POST ---
else if (method === "POST" && resource === "products") {
  let title = extra[0]
  let price = extra[1]
  let category = extra[2]

  if (!title || !price || !category) {
    console.log("Faltan datos para crear el producto. Usa:");
    console.log('npm start POST products "Título" Precio "Categoría"');
    process.exit()
  }

  let product = { title, price: parseFloat(price), category }

  fetch(`${base}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  })
    .then(r => r.json())
    .then(d => console.log("Producto creado:", d))
    .catch(e => console.error("Error al hacer POST:", e))
}

// --- DELETE ---
else if (method === "DELETE" && resource.startsWith("products/")) {
  let id = resource.split("/")[1]

  if (!id) {
    console.log("Debes especificar un ID para borrar. Ejemplo:");
    console.log("npm start DELETE products/1");
    process.exit()
  }

  fetch(`${base}/products/${id}`, { method: "DELETE" })
    .then(r => r.json())
    .then(d => console.log("Producto borrado:", d))
    .catch(e => console.error("Error al hacer DELETE:", e))
}

// --- Método o recurso no válido ---
else {
  console.log("No se reconoce el método o el recurso");

}


//---------------//
