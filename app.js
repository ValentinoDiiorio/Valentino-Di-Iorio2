let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Mostrar productos desde la API de Rick and Morty en index.html
if (document.getElementById("lista-productos")) {
  fetch("https://rickandmortyapi.com/api/character?page=1")
    .then(res => res.json())
    .then(data => {
      let productos = data.results.slice(0, 6); // 6 personajes
      let contenedor = document.getElementById("lista-productos");
      productos.forEach(p => {
        let precio = Math.floor(Math.random() * 10000) + 1000; // precio aleatorio 
        let div = document.createElement("div");
        div.innerHTML = `
          <h2>${p.name}</h2>
          <img src="${p.image}" width="150"/>
          <p>Especie: ${p.species}</p>
          <p>💲${precio}</p>
          <button onclick="verDetalle(${p.id}, ${precio})">Ver Detalle</button>
          <button onclick="agregarAlCarrito(${p.id}, '${p.name}', ${precio}, '${p.image}')">Agregar al Carrito</button>
        `;
        contenedor.appendChild(div);
      });
    })
    .catch(() => alert("Error al cargar productos de la API"));
}

// detalle
function verDetalle(id, precio) {
  localStorage.setItem("productoDetalle", JSON.stringify({id, precio}));
  window.location.href = "producto.html";
}

// Mostrar detalle en producto.html
if (document.getElementById("detalle-producto")) {
  let info = JSON.parse(localStorage.getItem("productoDetalle"));
  fetch("https://rickandmortyapi.com/api/character/" + info.id)
    .then(res => res.json())
    .then(p => {
      document.getElementById("detalle-producto").innerHTML = `
        <h2>${p.name}</h2>
        <img src="${p.image}" width="200"/>
        <p>Status: ${p.status}</p>
        <p>Especie: ${p.species}</p>
        <p>Origen: ${p.origin.name}</p>
        <p>Precio: 💲${info.precio}</p>
        <button onclick="agregarAlCarrito(${p.id}, '${p.name}', ${info.precio}, '${p.image}')">Agregar al Carrito</button>
      `;
    });
}

// Agregar al carrito
function agregarAlCarrito(id, nombre, precio, imagen) {
  let existe = carrito.find(item => item.id == id);
  if (existe) {
    existe.cantidad++;
  } else {
    carrito.push({ id, nombre, precio, imagen, cantidad: 1 });
  }
  localStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarCantidad();
  alert("Producto agregado al carrito");
}

// Mostrar carrito
if (document.getElementById("carrito")) {
  mostrarCarrito();
}

function mostrarCarrito() {
  let contenedor = document.getElementById("carrito");
  contenedor.innerHTML = "";
  let total = 0;
  carrito.forEach((p, i) => {
    total += p.precio * p.cantidad;
    let div = document.createElement("div");
    div.innerHTML = `
      <h2>${p.nombre}</h2>
      <img src="${p.imagen}" width="100"/>
      <p>Precio: ${p.precio} x ${p.cantidad}</p>
      <button onclick="eliminarDelCarrito(${i})">Eliminar</button>
    `;
    contenedor.appendChild(div);
  });
  document.getElementById("total").innerText = total;
}

// Eliminar producto
function eliminarDelCarrito(i) {
  carrito.splice(i, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
  actualizarCantidad();
}

// Comprar
if (document.getElementById("comprar")) {
  document.getElementById("comprar").addEventListener("click", () => {
    new Promise((resolve, reject) => {
      setTimeout(() => carrito.length > 0 ? resolve("Compra realizada con éxito!") : reject("Carrito vacío"), 1000);
    })
    .then(msg => {
      alert(msg);
      carrito = [];
      localStorage.removeItem("carrito");
      mostrarCarrito();
      actualizarCantidad();
    })
    .catch(err => alert(err));
  });
}

// Actualizar icono carrito
function actualizarCantidad() {
  let cantidad = carrito.reduce((acc, p) => acc + p.cantidad, 0);
  let span = document.getElementById("cantidad-carrito");
  if (span) span.innerText = cantidad;
}
actualizarCantidad();