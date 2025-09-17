
**DESCRIPCION**
Para este proyecto se utilizo un **sitio web de comercio electrónico** desarrollado en **HTML, CSS y JavaScript** que utiliza la **API pública de Rick and Morty** para obtener datos de personajes y mostrarlos como productos en una tienda online.

Los usuarios pueden:
- Explorar personajes (productos).
- Ver el detalle de cada personaje en otra página.
- Agregar productos al carrito de compras.
- Eliminar productos del carrito.
- Simular el proceso de compra.


**TECNOLOGIAS UTILIZADAS**
- **HTML5** → Estructura del sitio.  
- **CSS3** → Estilos y diseño responsive.  
- **JavaScript** → Lógica de interacción.  
- **Fetch API** → Obtención de personajes desde la API de Rick and Morty.  
- **Promesas** → Manejo de asincronía (fetch y compra simulada).  
- **Eventos** → Clicks en botones, agregar/eliminar productos.  
- **Objetos y localStorage** → Manejo del estado del carrito y persistencia de datos.


**ESTRUCTURA DE ARCHIVOS**
/tp final
 index.html -------- Página principal (lista de personajes)
 producto.html ----- Detalle de producto
 carrito.html ------ Carrito de compras
 style.css --------- Estilos generales
 app.js ------------ Lógica principal
 README.md --------- Documentación del proyecto


**FUNCIONALIDADES PRINCIPALES**
1. **Listado de productos**:  
   Se muestran 6 personajes de la API con su imagen, nombre, especie y un precio aleatorio.  

2. **Detalle del producto**:  
   Cada personaje tiene su propia página con información ampliada (estado, origen, imagen y precio).  

3. **Carrito de compras**:  
   - Agregar productos.  
   - Ver cantidad total.  
   - Eliminar productos.  
   - Calcular precio total.  

4. **Compra simulada**:  
   - Botón de comprar en el carrito.  
   - Uso de una promesa para simular el pago de forma asincrónica.  
   - Mensaje de confirmación o error si el carrito está vacío.  


**INSTRUCCIONES PARA EJECUTAR EL PROYECTO**
Si aparece el error:  
Parar el servidor desde la barra inferior de VS Code (Stop Live Server).


**Conceptos aplicados del TP**
- **Fetch**: Obtener datos desde la API de Rick and Morty.  
- **AJAX**: Actualización dinámica del contenido sin recargar la página.  
- **Objetos**: Representación de productos y carrito.  
- **Promesas**: Manejo asincrónico en fetch y simulación de compra.  
- **Eventos**: Interacción del usuario (clicks en botones).  
- **Carrito persistente**: Guardado con `localStorage`.  


