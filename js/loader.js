function cargarComponente(id, archivo) {
    fetch(`components/${archivo}`)
        .then(respuesta => respuesta.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;
        })
        .catch(error => {
            console.error("Error cargando componente:", archivo, error);
        });
}

cargarComponente("header", "header.html");
cargarComponente("formulario", "formulario.html");
cargarComponente("tabla", "tabla.html");
cargarComponente("mapa", "mapa.html");
cargarComponente("footer", "footer.html");
