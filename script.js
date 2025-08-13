const inputAutor = document.getElementById("autor")
const btnBuscar = document.getElementById("btnBuscar")
const resultadosDiv = document.getElementById("resultados")

async function buscarLibrosPorAutor() {
    const autor = inputAutor.value.trim();
    resultadosDiv.innerHTML = ""; // Limpiar resultados anteriores
    if (!autor) {
        resultadosDiv.innerHTML = `<p class="error"> Por favor, ingresa el nombre de un autor </p>`;
        return;
    }
    resultadosDiv.innerHTML = `<p> Buscando libros de ${autor}... </p>`;
    try {
        const url = `https://openlibrary.org/search.json?author=${encodeURIComponent(autor)}&limit=10`;
        const respuesta = await fetch(url);
        if (!respuesta.ok) {
            throw new Error("Error al buscar los libros");
        }
        const datos = await respuesta.json();
        if (datos.docs.length === 0) {
            resultadosDiv.innerHTML = `<p class="error"> No se encontraron libros de ${autor} </p>`;
            return;
        }
        const totalResultados = datos.numFound;
        resultadosDiv.innerHTML = `<p> Se encontraron ${totalResultados} libros de ${autor} </p>`;
        datos.docs.slice(0, 10).forEach(libro => {
            const titulo = libro.title || "Título no disponible";
            const anio = libro.first_publish_year || "Año no disponible";
            const autores = libro.author_name ? libro.author_name.join(", ") : "Autor no disponible";
            const libroHTML = `<div class=\"libro\"> 
                <h3>${titulo}</h3>
                <p>Año: ${anio}</p>
                <p>Autor: ${autores}</p>
            </div>`;
            resultadosDiv.innerHTML += libroHTML;
        });
    } catch (error) {
        resultadosDiv.innerHTML = `<p class=\"error\"> ${error.message} </p>`;
    }
}
btnBuscar.addEventListener("click", buscarLibrosPorAutor);

inputAutor.addEventListener("keypress", e => {
    if (e.key === "Enter") {
        buscarLibrosPorAutor();
    }
});