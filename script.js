
function actualizarReloj() {
    const ahora = new Date();

    const hora = ahora.toLocaleTimeString("es-MX", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });

    const fecha = ahora.toLocaleDateString("es-MX", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    document.getElementById("hora").textContent = hora;
    document.getElementById("fecha").textContent = fecha;
}

actualizarReloj();
setInterval(actualizarReloj, 1000);


const zonaHoraria = Intl.DateTimeFormat()
    .resolvedOptions().timeZone;

document.getElementById("zona-horaria").textContent =
    "Zona horaria: " + zonaHoraria;


const boton = document.getElementById("obtener-ubicacion");

boton.addEventListener("click", obtenerUbicacion);


function obtenerUbicacion() {
    const estado = document.getElementById("estado");

    if (!navigator.geolocation) {
        estado.textContent =
            "Tu navegador no admite la geolocalización.";
        return;
    }

    estado.textContent = "Buscando ubicación...";
    boton.disabled = true;

    navigator.geolocation.getCurrentPosition(
        mostrarUbicacion,
        mostrarError,
        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }
    );
}


function mostrarUbicacion(posicion) {
    const latitud = posicion.coords.latitude;
    const longitud = posicion.coords.longitude;

    document.getElementById("estado").textContent =
        "Ubicación obtenida correctamente";

    document.getElementById("latitud").textContent =
        "Latitud: " + latitud.toFixed(6);

    document.getElementById("longitud").textContent =
        "Longitud: " + longitud.toFixed(6);

    const mapa = document.getElementById("mapa");

    mapa.href =
        `https://www.google.com/maps?q=${latitud},${longitud}`;

    mapa.hidden = false;
    boton.disabled = false;
}


function mostrarError(error) {
    const estado = document.getElementById("estado");

    switch (error.code) {
        case 1:
            estado.textContent =
                "Permiso de ubicación denegado.";
            break;

        case 2:
            estado.textContent =
                "No se pudo determinar tu ubicación.";
            break;

        case 3:
            estado.textContent =
                "Se agotó el tiempo de espera.";
            break;

        default:
            estado.textContent =
                "Ocurrió un error al obtener la ubicación.";
    }

    boton.disabled = false;
}
