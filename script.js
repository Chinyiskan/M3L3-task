// ══════════════════════════════════════════════════════════════
//  GameVault — Tienda de Videojuegos  |  script.js
//  M3L3 · LevelUp Code Bootcamp 2026
//
//  INSTRUCCIONES:
//  → Este es el único archivo que debes editar.
//  → El HTML y el CSS ya están listos. Tu trabajo es JavaScript.
//  → No borres nada de lo que ya existe.
// ══════════════════════════════════════════════════════════════


// ────────────────────────────────────────────────────────────
//  SECCIÓN 1 — CATÁLOGO (ya cargado ✅)
//  Este es el inventario de la tienda. Cada objeto representa
//  un juego con sus propiedades reales.
//  Léelo bien — usarás estas propiedades en tus funciones.
// ────────────────────────────────────────────────────────────

let catalogo = [
    { titulo: "Elden Ring",       genero: "RPG",        plataforma: "PC",  precio: 59.99, rating: 9.5, stock: 4,  disponible: true,  imagen: "images/eldenring.jpg"     },
    { titulo: "FIFA 25",          genero: "Deportes",   plataforma: "PS5", precio: 69.99, rating: 7.8, stock: 2,  disponible: true,  imagen: "images/fifa25.jpg"         },
    { titulo: "Hollow Knight",    genero: "Aventura",   plataforma: "PC",  precio: 14.99, rating: 9.3, stock: 0,  disponible: false, imagen: "images/hollowknight.jpg"   },
    { titulo: "Call of Duty MW3", genero: "FPS",        plataforma: "PS5", precio: 69.99, rating: 7.2, stock: 6,  disponible: true,  imagen: "images/callofduty.jpg"     },
    { titulo: "Stardew Valley",   genero: "Indie",      plataforma: "PC",  precio: 14.99, rating: 9.4, stock: 1,  disponible: true,  imagen: "images/stardewvalley.jpg"  },
    { titulo: "Tekken 8",         genero: "Pelea",      plataforma: "PS5", precio: 59.99, rating: 8.9, stock: 3,  disponible: true,  imagen: "images/tekken.webp"        },
    { titulo: "Hades",            genero: "RPG",        plataforma: "PC",  precio: 24.99, rating: 9.6, stock: 0,  disponible: false, imagen: "images/hades.jpg"          },
    { titulo: "Spider-Man 2",     genero: "Aventura",   plataforma: "PS5", precio: 69.99, rating: 9.1, stock: 2,  disponible: true,  imagen: "images/spiderman2.jpg"     },
    { titulo: "NBA 2K25",         genero: "Deportes",   plataforma: "PC",  precio: 59.99, rating: 8.5, stock: 10, disponible: true,  imagen: "images/nba2k25.jpg"        },
    { titulo: "Baldur's Gate 3",  genero: "RPG",        plataforma: "PC",  precio: 59.99, rating: 9.8, stock: 1,  disponible: true,  imagen: "images/baldurs.jpg"        },
    { titulo: "Dawn of War 4",    genero: "Estrategia", plataforma: "PC",  precio: 39.99, rating: 9.8, stock: 1,  disponible: true,  imagen: "images/dawnofwar.jpg"      },
    { titulo: "Rimworld",         genero: "Simulacion", plataforma: "PC",  precio: 34.99, rating: 9.8, stock: 1,  disponible: true,  imagen: "images/rimwolrd.png"       }
];


// ────────────────────────────────────────────────────────────
//  SECCIÓN 2 — FUNCIONES DE UI (ya implementadas ✅)
//  Estas son tus herramientas listas para usar.
//  Lee crearTarjeta() — te dice exactamente qué propiedades
//  usa cada objeto. No las modifiques.
// ────────────────────────────────────────────────────────────

function crearTarjeta(juego) {
    let precioTexto = juego.precio === 0 ? "GRATIS" : "$" + juego.precio.toFixed(2);

    let claseStock = "stock-ok";
    let textoStock = juego.stock + " uds";
    let iconStock = '<i class="fa-solid fa-circle-check"></i>';
    if (juego.stock === 0) {
        claseStock = "stock-cero";
        textoStock = "Agotado";
        iconStock = '<i class="fa-solid fa-ban"></i>';
    } else if (juego.stock <= 2) {
        claseStock = "stock-bajo";
        textoStock = "¡Últimas!";
        iconStock = '<i class="fa-solid fa-fire"></i>';
    }

    let claseCard = juego.disponible ? "juego-card" : "juego-card sin-stock";
    let imgSrc = juego.imagen || "images/placeholder.jpg";

    return `
        <div class="${claseCard}">
            <div class="card-img-wrap">
                <img class="card-img" src="${imgSrc}" alt="${juego.titulo}" loading="lazy" />
                <span class="card-stock ${claseStock}">${iconStock} ${textoStock}</span>
            </div>
            <div class="card-body">
                <p class="card-genero">${juego.genero}</p>
                <p class="card-titulo">${juego.titulo}</p>
                <p class="card-plataforma"><i class="fa-solid fa-desktop"></i> ${juego.plataforma}</p>
                <div class="card-footer">
                    <span class="card-precio"><i class="fa-solid fa-tag"></i> ${precioTexto}</span>
                    <span class="card-rating"><i class="fa-solid fa-star"></i> ${juego.rating}</span>
                </div>
            </div>
        </div>
    `;
}

function renderizarLista(lista) {
    let grid = document.getElementById("gridJuegos");
    let estadoVacio = document.getElementById("estadoVacio");

    grid.innerHTML = "";

    if (lista.length === 0) {
        estadoVacio.classList.remove("oculto");
        document.getElementById("statTotal").textContent = "0 resultados";
        return;
    }

    estadoVacio.classList.add("oculto");

    lista.forEach(function(juego) {
        grid.innerHTML += crearTarjeta(juego);
    });

    document.getElementById("statTotal").textContent = lista.length + " juego" + (lista.length !== 1 ? "s" : "");
}

function mostrarDetalle(juego) {
    let precioTexto = juego.precio === 0 ? "GRATIS" : "$" + juego.precio.toFixed(2);
    let estadoTexto = juego.disponible
        ? '<i class="fa-solid fa-circle-check" style="color:#4ade80"></i> Disponible'
        : '<i class="fa-solid fa-circle-xmark" style="color:#f87171"></i> No disponible';

    document.getElementById("contenidoDetalle").innerHTML = `
        <div class="detalle-grid">
            <div class="detalle-item"><p class="d-label">Título</p>     <p class="d-valor">${juego.titulo}</p></div>
            <div class="detalle-item"><p class="d-label">Género</p>     <p class="d-valor">${juego.genero}</p></div>
            <div class="detalle-item"><p class="d-label">Plataforma</p> <p class="d-valor">${juego.plataforma}</p></div>
            <div class="detalle-item"><p class="d-label">Precio</p>     <p class="d-valor">${precioTexto}</p></div>
            <div class="detalle-item"><p class="d-label">Rating</p>     <p class="d-valor">⭐ ${juego.rating}</p></div>
            <div class="detalle-item"><p class="d-label">Stock</p>      <p class="d-valor">${juego.stock} unidades</p></div>
            <div class="detalle-item"><p class="d-label">Estado</p>     <p class="d-valor">${estadoTexto}</p></div>
        </div>
    `;

    document.getElementById("panelDetalle").classList.remove("oculto");
}

function mostrarAlertaStock(hay) {
    let alerta = document.getElementById("alertaStock");
    // hay es true o false — lo que retorna some()
    if (hay) {
        alerta.classList.remove("oculto");
    } else {
        alerta.classList.add("oculto");
    }
}

function mostrarDestacado(juego) {
    let banner = document.getElementById("bannerDestacado");
    if (juego) {
        banner.innerHTML = '<i class="fa-solid fa-trophy"></i> Top del filtro actual: <strong>' + juego.titulo + '</strong> &mdash; <i class="fa-solid fa-star"></i> ' + juego.rating;
        banner.classList.remove("oculto");
    } else {
        banner.classList.add("oculto");
    }
}


// ────────────────────────────────────────────────────────────
//  SECCIÓN 3 — FUNCIONES DE CONSULTA
//
//  🎫 TICKET 1 — Implementa filtrarPorGenero() con filter
//  🎫 TICKET 2 — Implementa filtrarDisponibles() con filter
//  🎫 TICKET 3 — Implementa buscarJuego() con find
//  🎫 TICKET 4 — Implementa hayStockCritico() con some
// ────────────────────────────────────────────────────────────

// Recibe una lista y un género — retorna solo los juegos de ese género.
// ✅ filter recorre el array y guarda los elementos donde la función retorna true.
function filtrarPorGenero(lista, genero) {
    // TODO — retorna filter sobre lista
    // Condición: el género del juego debe ser igual al género recibido
    // Pista: return lista.filter(function(juego) { return juego.genero === genero; });
}

// Recibe una lista — retorna solo los juegos donde disponible es true.
function filtrarDisponibles(lista) {
    // TODO — retorna filter sobre lista
    // Condición: juego.disponible debe ser true
}

// Recibe un título exacto — retorna el objeto del juego, o undefined si no existe.
// ✅ find es para cuando buscas UNO específico — no retorna array, retorna el objeto directo.
function buscarJuego(titulo) {
    // TODO — retorna find sobre catalogo
    // Condición: el título del juego debe ser igual al título recibido
}

// Recibe una lista — retorna true si ALGÚN juego tiene stock menor o igual a 2.
// ✅ some responde "¿existe al menos uno que...?" con un simple true o false.
function hayStockCritico(lista) {
    // TODO — retorna some sobre lista
    // Condición: juego.stock <= 2
}


// ────────────────────────────────────────────────────────────
//  SECCIÓN 4 — ORQUESTADOR Y EVENTOS
//
//  🎫 TICKET 5 — Conecta tus funciones en los bloques TODO.
//  El flujo ya está armado — tú solo completas las llamadas.
// ────────────────────────────────────────────────────────────

function aplicarFiltros() {
    let generoSeleccionado = document.getElementById("selectGenero").value;
    let soloDisponibles    = document.getElementById("checkDisponible").checked;

    document.getElementById("panelDetalle").classList.add("oculto");
    document.getElementById("inputBuscar").value = "";

    // Empezamos con todo el catálogo y vamos filtrando por capas —
    // cada filtro activo reduce el resultado del anterior
    let resultado = catalogo;

    // TODO — si se seleccionó un género, filtra por ese género
    // Pista: if (generoSeleccionado !== "") {
    //            resultado = filtrarPorGenero(resultado, generoSeleccionado);
    //        }

    // TODO — si el checkbox está marcado, filtra solo los disponibles

    // TODO — verifica si hay stock crítico en el resultado y activa la alerta

    // Pintamos el resultado en pantalla (ya implementado ✅)
    renderizarLista(resultado);

    // 🔥 BONUS — descomenta estas dos líneas cuando tengas obtenerMejorJuego() listo
    // let mejor = obtenerMejorJuego(resultado);
    // mostrarDestacado(mejor);
}

// El select de género aplica los filtros cada vez que cambia
document.getElementById("selectGenero").addEventListener("change", function() {
    aplicarFiltros();
});

// El checkbox de disponibilidad aplica los filtros cada vez que cambia
document.getElementById("checkDisponible").addEventListener("change", function() {
    aplicarFiltros();
});

// Botón BUSCAR — usa find para encontrar un juego por título exacto
document.getElementById("btnBuscar").addEventListener("click", function() {
    let titulo = document.getElementById("inputBuscar").value.trim();

    if (titulo === "") {
        aplicarFiltros();
        return;
    }

    // TODO — usa buscarJuego() para encontrar el juego con ese título exacto
    // Pista: let juego = buscarJuego(titulo);

    // TODO — si se encontró algo muéstralo, si no avisa al usuario
    // Recuerda: find retorna undefined cuando no encuentra nada
});

// Botón CERRAR FICHA — oculta el panel de detalle
document.getElementById("btnCerrarDetalle").addEventListener("click", function() {
    document.getElementById("panelDetalle").classList.add("oculto");
});

// Botón LIMPIAR — resetea todos los controles y vuelve al catálogo completo
document.getElementById("btnLimpiar").addEventListener("click", function() {
    document.getElementById("selectGenero").value      = "";
    document.getElementById("checkDisponible").checked = false;
    document.getElementById("inputBuscar").value       = "";
    document.getElementById("panelDetalle").classList.add("oculto");
    aplicarFiltros();
});

// Carga inicial — pintamos todo el catálogo cuando abre la página
aplicarFiltros();


// ════════════════════════════════════════════════════════════
//  🔥 EXTRA BONUS: EL JUEGO MÁS VALORADO DEL FILTRO
// ════════════════════════════════════════════════════════════
//
//  Implementa obtenerMejorJuego(lista):
//  recibe la lista filtrada y retorna el juego con el rating más alto.
//
//  El truco: find no sabe cuál es el máximo por sí solo.
//  Por eso hay dos pasos:
//  1 — Recorrer la lista con forEach para encontrar el mejor rating (dado ✅)
//  2 — Usar find para atrapar el objeto que tenga ese rating exacto (tu turno)
//
//  Cuando esté lista, descomenta las dos líneas del BONUS en aplicarFiltros()
//  y verás el banner actualizarse en tiempo real al cambiar los filtros.
//
//  ⚠️ El programa funciona perfectamente sin este bonus.

function obtenerMejorJuego(lista) {
    if (lista.length === 0) return null;

    // Paso 1 — encontrar el rating más alto de la lista (ya implementado ✅)
    // Un acumulador que va guardando el mayor número que va viendo
    let mejorRating = 0;
    lista.forEach(function(juego) {
        if (juego.rating > mejorRating) {
            mejorRating = juego.rating;
        }
    });

    // Paso 2 — TODO: usa find para retornar el juego que tenga ese rating
    // Ahora que sabes cuál es el mejor rating, find puede buscarlo exactamente
    // Pista: return lista.find(function(juego) { return juego.rating === mejorRating; });
}