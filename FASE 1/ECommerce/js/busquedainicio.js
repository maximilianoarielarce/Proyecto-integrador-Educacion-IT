/* document.getElementById("form-busqueda").addEventListener("submit", function(e) {
    e.preventDefault(); // Evita recargar la página
    let texto = document.getElementById("buscar").value.trim();
    
    if (texto) {
        alert("Buscando: " + texto);
        // Aquí puedes hacer algo con la búsqueda
        // window.location.href = "resultados.html?q=" + encodeURIComponent(texto);
    } else {
        alert("Por favor, ingresa un término de búsqueda.");
    }
}); */

/* document.querySelector("#barra-busqueda form").addEventListener("submit", function(e) {
    e.preventDefault(); // Evita recargar la página
    
    let query = document.querySelector("#barra-busqueda input[type='text']").value.toLowerCase().trim();
    let items = document.querySelectorAll(".item"); // Cambia ".item" por la clase de tus productos/destinos
    
    items.forEach(function(item) {
        let texto = item.textContent.toLowerCase();
        
        if (texto.includes(query)) {
            item.style.display = "block"; // Mostrar si coincide
        } else {
            item.style.display = "none"; // Ocultar si no coincide
        }
    });
});
 */