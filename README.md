# 🎮 GameVault — Panel de Inventario

> **M3L3 · LevelUp Code Bootcamp 2026**

## ¿Qué es esto?

GameVault es una tienda de venta de juegos online, aunque el catálogo
está online, solo vende juegos físicos; por tanto, tienen un stock limitado.

Tu trabajo: **hacer que el panel de consultas (filtros de búsqueda) funcione**.

---

## Cómo empezar

1. Clona el repositorio
2. Abre `index.html` en el navegador (no necesitas servidor)
3. Abre `script.js` — ahí están todos tus tickets

---

## Tus tickets

### 🎫 TICKET 1 — `filtrarPorGenero(lista, genero)`
Recibe el catálogo y un string de género.
Retorna un nuevo array con solo los juegos que coincidan.
→ Herramienta: **`filter`**

### 🎫 TICKET 2 — `filtrarDisponibles(lista)`
Recibe una lista y retorna solo los juegos donde `disponible` es `true`.
→ Herramienta: **`filter`**

### 🎫 TICKET 3 — `buscarJuego(titulo)`
Recibe un título exacto y retorna el objeto del juego, o `undefined` si no existe.
→ Herramienta: **`find`**

### 🎫 TICKET 4 — `hayStockCritico(lista)`
Recibe una lista y retorna `true` si algún juego tiene `stock <= 2`.
→ Herramienta: **`some`**

### 🎫 TICKET 5 — `aplicarFiltros()` + botón Buscar
Conecta las funciones anteriores en los bloques TODO del orquestador
y en el evento del botón Buscar. Las pistas están en los comentarios.

---

## Estado esperado al terminar

- El select de género filtra las tarjetas en tiempo real
- El checkbox oculta los juegos agotados
- El buscador encuentra un juego exacto y abre su ficha completa
- La alerta de stock crítico en el header aparece y desaparece según el filtro activo

---

## 🔥 Bonus — `obtenerMejorJuego(lista)`

Usa `find` para retornar el juego con el rating más alto de la lista actual.
El paso 1 (calcular el mejor rating con `forEach`) ya está implementado — tú resuelves el paso 2.
Cuando esté listo, descomenta las dos líneas del BONUS en `aplicarFiltros()`
y el banner superior mostrará el top del filtro en tiempo real.

> ⚠️ El programa funciona perfectamente sin el bonus.