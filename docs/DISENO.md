# DISEÑO — MAL CRIADO

Referencias fuente: `docs\referencia\alta-fidelidad-general.png` (14 pantallas), `docs\referencia\mapa-navegacion.png` (enlaces entre pantallas), `assets\logos-unidos.png` (hero portada). Medidas sobre frame de 1440 px.

**Capturas nítidas añadidas (tienen prioridad sobre la general para lo que cubren):** `docs\referencia\04-catalogo-premium.png`, `docs\referencia\u1-catalogo-urban.png`, `docs\referencia\u1-filtro-precio.png`, `docs\referencia\11-acceso.png`, `docs\referencia\gestion-turnos.png` (pantalla 09), `docs\referencia\07-outfit-1.png` / `07-outfit-2.png`, `docs\referencia\08-ayuda.png`, `docs\referencia\06-cesta.png`, `docs\referencia\u2-ficha-urban.png`, `docs\referencia\10-gestion-articulos.png`, `docs\referencia\12-finalizar-compra.png` y `docs\referencia\02-registro.png`. Sus datos sustituyen a los de §1 (cabecera, pie) y §3 (pantallas 04/U1/11/09/07/08/06/05/U2/10/12/02) allí donde entren en conflicto.

**Estilo elegido:** inmersivo (scroll animado, GSAP ScrollTrigger, Lenis, secuencias de imágenes donde aporten). Confirmado por el usuario el 2026-12-02.

**Estado del proyecto:** no hay código todavía (solo `assets\` y `docs\`), así que no hay tabla de diferencias real que comparar — las 14 pantallas están pendientes de construir desde cero. Este documento es la base de diseño antes de escribir nada.

---

## 1. Sistema general

### Paleta y tipografía

| Zona | Valor |
|---|---|
| Fondo PREMIUM | Crema `#F6F1E7` |
| Banda/sección PREMIUM (DUDA tono exacto) | Beige oscuro `≈#ECE4D3` |
| Texto y botones principales PREMIUM | Azul marino `#14263F` |
| Acento PREMIUM (enlaces "ver todo", etiquetas "Entregado/En stock") | Verde `#3F6B52` |
| Fondo URBAN | Negro (cabecera) + gris muy claro `≈#F2F2F0` (resto) |
| Tarjeta de producto URBAN | Gris `≈#D9D9D6` |
| Botón principal URBAN | Naranja `#FF5A00` |
| Tarjetas/formularios (ambos) | Blanco, borde fino beige, radio ≈6-8px |
| Tipografía títulos | Playfair Display (PREMIUM) / Inter bold (URBAN) |
| Tipografía texto | DM Sans (PREMIUM) / Inter (URBAN) |

Imágenes de producto: ilustraciones planas centradas sobre fondo de color suave. PREMIUM: beige, verde salvia `≈#CFDCD3`, azul grisáceo `≈#CBD3E1`; prendas marino/verde/beige con corona pequeña en el pecho. URBAN: prendas negras/grises con corona naranja grande.

### Cabecera (todas las páginas, ≈72px alto, ancho completo)

Confirmado con capturas nítidas `04-catalogo-premium.png` / `u1-catalogo-urban.png` (sustituye lo anterior, ya no hay dudas aquí salvo lo indicado):

- **Logo** (izda, apilado: corona encima, texto en dos líneas "MAL / CRIADO" debajo, centrado):
  - PREMIUM: texto crema, corona pequeña verde salvia, trazo fino tipo línea.
  - URBAN: estilo grafiti pintado a mano, "MAL" en naranja, "CRIADO" en blanco, corona con pinchos sobre el texto.
- **Menú central**, 6 enlaces: *Novedades · Mujer · Hombre · Accesorios · Diseña tu outfit · Ayuda*. El activo va **en negrita y subrayado** (no solo subrayado).
- **Derecha**, en este orden: selector píldora **URBAN | PREMIUM** → icono lupa + texto "Buscar" → icono persona + texto "Mi perfil" → icono de bolsa + texto **"Cesta (N)"**, donde N es el nº de artículos (confirmado con `gestion-turnos.png`: se ve "Cesta (2)"). Icono y texto van en línea horizontal (no apilados).
  - PREMIUM: fondo marino `#14263F`; píldora activa PREMIUM con fondo **crema** `#F6F1E7` y texto marino; píldora URBAN (inactiva) solo texto blanco sin relleno.
  - URBAN: fondo negro; píldora activa URBAN con fondo **naranja** `#FF5A00` y **texto negro**; píldora PREMIUM (inactiva) solo texto blanco sin relleno.
- Las dos zonas comparten el mismo logo **separado** de la cabecera (corona + texto), no la imagen `logos-unidos.png` (esa es solo del hero de Inicio).

### Pie (todas)

Confirmado con capturas (`07-outfit-2.png`), ya no hay duda — **sin copyright ni enlaces legales**: banda beige `#ECE4D3` ≈64px de alto. Izquierda: "MAL CRIADO · Proyecto 2 · Diseño de Interfaces Web". Derecha: "Autores: Gabriel Reyes · Adrián Sanchez · Adrián Reyes · Abel Miñon". DM Sans pequeña, gris. *(Corregido en código el 2026-12-02: ya no se implementa el pie antiguo con © y Aviso legal/Privacidad/Cookies/Contacto.)*

### Contenedor

Márgenes laterales ≈56-64px. Migas de pan pequeñas en gris encima del título en páginas internas.

### Transición URBAN ↔ PREMIUM

Es un cambio de piel global (color, tipografía, imágenes de producto) disparado desde la píldora de la cabecera — se trata en el apartado de animaciones (§3) porque el usuario lo pidió explícitamente como animación "fuerte".

---

## 2. Dudas a revisar (texto provisional, pendiente de confirmación del usuario)

| # | Dónde | Duda | Texto provisional usado |
|---|---|---|---|
| 1 | Sistema | Tono exacto de la banda beige oscura | `#ECE4D3` |
| ~~2~~ | Cabecera | ~~Enlaces del menú central~~ | **Resuelto por captura:** Novedades · Mujer · Hombre · Accesorios · Diseña tu outfit · Ayuda |
| ~~3~~ | Pie | ~~Enlaces legales~~ | **Resuelto por captura:** no hay enlaces legales ni copyright, ver §1 |
| 4 | 01 Inicio — Hero | Antetítulo pequeño | "Nueva colección" |
| 5 | 01 Inicio — Hero | Párrafo de 2 líneas | "Dos formas de vestir, una sola marca. Elige tu estilo y descubre piezas pensadas para ti." |
| 6 | 01 Inicio — Hero | Texto botones | "Comprar URBAN" / "Comprar PREMIUM" |
| 7 | 01 Inicio — Más vendido | Nombre/precio de los 4 productos | Placeholder "Camisa Oxford Corona" + resto por definir |
| 8 | 01 Inicio — Banda donación | Texto de una línea + botón | "Dona tu ropa usada y llévate un 10% de descuento en tu próxima compra" / botón "Donar ropa" |
| 9 | 03 Perfil | Orden del menú lateral | Resumen, Mis pedidos, Armario digital, Outfits guardados, Mis datos, Cerrar sesión |
| 10 | U2 Ficha Urban | Precio | 34,90 € |
| ~~11~~ | 07 Diseña tu outfit | ~~Texto del botón superior derecho~~ | **Resuelto por captura:** "Guardar outfit", confirmado |
| ~~12~~ | 11 Acceso | ~~Función del botón borde secundario~~ | **Resuelto por captura:** es "Continuar con Google" (solo visual, sin login real) |
| 13 | 08 Ayuda | Párrafo de 2 líneas bajo "Centro de ayuda" | "Consulta el estado de tus pedidos, gestiona devoluciones o dona tu ropa usada. Estamos aquí para ayudarte." |

---

## 3. Las 14 pantallas

### 01 — Inicio
1. Hero 2 columnas sobre crema: antetítulo + título Playfair 2 líneas ("Elige cómo quieres vestir: urbano o premium", ≈48px) + párrafo + botones (naranja relleno "Comprar URBAN", borde marino "Comprar PREMIUM"). Imagen `logos-unidos.png` (≈380×360) con borde de papel.
2. "Compra por categoría": 4 tarjetas (≈310×180) — Mujer, Hombre, Accesorios, Novedades.
3. "Lo más vendido" + "Ver todo" verde: 4 tarjetas altas (≈310×350), nombre + precio debajo.
4. Banda donación (beige oscuro, ≈130px, radio): título + texto + botón marino a la derecha.

### 02 — Registro (`registro.html`)
Confirmado con captura nítida `02-registro.png` (sin migas; el contenido empieza ≈32px bajo la cabecera):
- 2 columnas (≈40% / 55%), alineadas arriba.
- **Izquierda**, tarjeta blanca (borde beige, radio, padding ≈32px): "Crea tu cuenta" (Playfair grande) + "Con tu perfil podrás seguir tus pedidos y guardar tus outfits." (gris); Nombre completo ("Ej. Lucía Martín"); Correo electrónico ("nombre@correo.com"); fila de 2: Contraseña ("Mínimo 8 caracteres") | Repite la contraseña ("Vuelve a escribirla"); check "Acepto las condiciones y la política de privacidad"; botón marino ancho "Registrarme"; centrado debajo "¿Ya tienes cuenta?" gris + enlace verde negrita "Inicia sesión" (→ `acceso.html`).
- **Derecha:** panel grande azul grisáceo `#CBD3E1` (≈ alto de la tarjeta menos ≈90px), radio pequeño, con ilustración de una sudadera/blazer beige con corona verde centrada (≈170px); debajo "Con tu cuenta puedes…" (Playfair) + 3 puntos con check fino verde: "Seguir tus pedidos en curso y ver tu historial" / "Guardar prendas en tu armario digital y probar outfits" / "Pedir devoluciones y donar ropa a cambio de descuentos".
- **Lógica:** validación en el navegador (campos obligatorios, correo válido, contraseña ≥8 caracteres, ambas contraseñas iguales, check marcado) con mensajes de error bajo cada campo. Al registrarse: guarda solo nombre y correo en `localStorage` (**nunca la contraseña**), muestra aviso de confirmación y lleva a `perfil.html`. Animación: la ilustración entra con ligero escalado y los 3 puntos aparecen escalonados.

### 03 — Perfil
Menú lateral (6 opciones, activa con fondo beige). Derecha: saludo + "Outfits guardados" (2 tarjetas con etiqueta de estado, 3 miniaturas, total, botón borde), "Mi armario" (lista con miniatura/nombre/precio + botón marino), "Historial de pedidos" (tabla con píldora de estado verde/beige).

### 04 — Catálogo PREMIUM
Confirmado con captura nítida `04-catalogo-premium.png`:
- Migas: *Inicio / Premium / Camisetas*.
- Buscador ancho, icono lupa dentro a la izda, placeholder "Buscar camisetas, pantalones, sudaderas…", botón a la derecha (marino).
- Filtros izda (≈220px): título "Categorías" (Playfair). Lista con contador, fila activa con fondo beige y negrita: Camisetas 24 (activa), Pantalones 18, Sudaderas 12, Chaquetas 9, Calzado 15, Accesorios 21.
- "Talla": círculos XS S M L XL, M activa (círculo marino relleno, texto blanco).
- "Color": 5 círculos — crema, marino, verde, beige, azul grisáceo. **La muestra clara necesita borde fino gris (1px) para distinguirse del fondo** (mismo problema que en URBAN, ver abajo).
- "Precio" (confirmado con `u1-filtro-precio.png`): mismo estilo de título que "Talla"/"Color". Deslizador doble (dos `<input type="range">` superpuestos) rango 10–150 €, estilado a mano (sin aspecto nativo del navegador): pista fina 4px gris claro `≈#D4D4D4` con extremos redondeados, tramo seleccionado entre tiradores en **marino** `#14263F`, tiradores círculos ≈22px fondo blanco + borde 2-3px marino. Debajo, "10 €" / "150 €" en gris, actualizándose al mover. Filtra las tarjetas en vivo. Microanimación: el tirador crece ligeramente al hover, nada más.
- Título "Camisetas · Premium" (Playfair grande) + "Mostrando 6 de 24 artículos" en gris; arriba a la dcha, caja "Ordenar: Novedades" (fondo beige).
- Tarjetas: imagen cuadrada con fondo de color, ilustración plana con corona pequeña verde; nombre debajo en negrita. Primeros 3 productos reales: **Camisa Oxford Corona**, **Pantalón sastre Bruma**, **Vestido midi Noble** (precios no visibles en la captura, cortados).

### U1 — Catálogo URBAN
Confirmado con captura nítida `u1-catalogo-urban.png`, misma estructura que 04 en piel URBAN:
- Migas: *Inicio / Urban / Camisetas*.
- Buscador igual, botón naranja (cortado en la captura, color inferido de la piel).
- Categorías: misma lista y contadores que PREMIUM (24/18/12/9/15/21), fila activa con fondo gris claro.
- Talla: M activa en círculo negro relleno, texto blanco.
- Color: círculos — negro, **blanco (con borde fino gris 1px para que se vea sobre el fondo claro — confirmado en `u1-filtro-precio.png`, donde se ve el hueco de esa muestra sin borde)**, naranja (activo), gris, gris oscuro.
- Precio: mismo deslizador doble 10–150 € que en Premium, pero tramo seleccionado y borde de los tiradores en **naranja** `#FF5A00` en vez de marino. Resto igual (pista gris `≈#D4D4D4`, tiradores ≈22px, texto "10 €"/"150 €", filtra en vivo, hover con crecimiento ligero).
- Título "Camisetas · Urban" + "Mostrando 6 de 24 artículos"; "Ordenar: Novedades" igual que en Premium.
- Tarjetas con prenda negra/gris y corona naranja grande: **Camiseta oversize MAL** (34,90 €), **Cargo street negro** (59,90 €), **Sudadera Corona Barrio** (64,90 €, nombre cortado en la captura — inventado por coherencia con el resto del naming "Corona").

### U2 — Ficha URBAN (`ficha-urban.html`) / 05 — Ficha PREMIUM (`ficha.html`)
Confirmado con captura nítida `u2-ficha-urban.png` (ya no hay dudas aquí); 05 PREMIUM usa la misma estructura con su propio estilo (antetítulo y acentos en verde en vez de naranja, título en Playfair en vez de Inter bold, botón principal marino en vez de naranja).
- Migas: "Inicio / Urban / Camisetas / Camiseta oversize MAL" (en PREMIUM: "Inicio / Premium / …").
- **Galería (≈50%):** columna de 4 miniaturas cuadradas ≈70px (fondos gris/beige, la activa resaltada) + imagen principal grande ≈400×460 (proporción ≈0,87), fondo gris claro, prenda centrada.
- **Info (≈45%):** antetítulo pequeño en mayúsculas "URBAN · CAMISETAS" (naranja; verde en PREMIUM) · título "Camiseta oversize MAL" (Inter bold grande; Playfair en PREMIUM) · estrellas 4/5 doradas + "4,5 · 28 opiniones" en gris · precio "34,90 €" negrita grande · descripción gris ("Camiseta oversize de algodón pesado con el logo MAL CRIADO y la corona estampados en la espalda. Corte ancho, pensada para la calle.") · "Talla": píldoras XS S M L XL (M activa, negra; marina en PREMIUM) · "Color": 3 círculos — negro, naranja (activo), gris (en PREMIUM, paleta propia) · fila: selector − 1 + con borde, botón naranja con icono de bolsa "Añadir a la cesta" (marino en PREMIUM), botón borde "Probar en mi outfit" (→ `outfit.html` con esa prenda) · 2 acordeones con flecha: "Composición y cuidados", "Envíos y devoluciones".
- **"Opiniones de otros compradores":** tarjeta resumen "4,5" muy grande + estrellas + "Basado en 28 opiniones" + botón borde "Escribir una opinión". 3 tarjetas de opinión (avatar círculo gris, nombre negrita, fecha gris, estrellas, texto): Marta G. · hace 2 semanas · 5★ · "Muy buena calidad y el corte queda perfecto. Me ha encantado cómo combina con el resto de la colección." / Javier P. · hace 1 mes · 4★ · "Buen tejido por el precio. Yo pediría una talla más si te gusta holgada." / Lucía R. · hace 2 meses · 4★ · "El color es idéntico al de la foto y combina con todo."
- **"Artículos similares":** 4 tarjetas altas (imagen proporción ≈0,8, fondo gris/beige, nombre negrita, precio gris): Cargo street negro 59,90€ · Sudadera Corona Back 64,90€ · Bomber CRIADO 89,90€ · Camiseta oversize MAL 34,90€.
- **Interacción:** clic en miniatura cambia la imagen principal con crossfade; talla y color seleccionables; acordeones con apertura animada (altura + flecha girando); "Añadir a la cesta" guarda en `localStorage` con la talla/color elegidos, anima el contador "Cesta (n)" y muestra un aviso breve. **Animación de scroll:** la galería queda fija (`sticky`) mientras baja la info; opiniones y similares entran escalonados al hacer scroll.

### 06 — Cesta
Confirmado con captura nítida `06-cesta.png` (ya no hay dudas aquí):
- Migas "Inicio / Mi cesta".
- **Izquierda (≈64%):** título "Tu cesta" (Playfair grande) + "3 artículos" (gris). Lista de tarjetas blancas separadas ≈24px, borde fino beige, radio ≈6px, padding ≈20px. Cada una: miniatura cuadrada ≈135px con fondo de color + ilustración de la prenda; nombre (DM Sans medium ≈19px) y debajo "Talla M · Azul marino" / "Precio unidad 79,90 €" en gris; selector de cantidad con borde − 1 + (≈148×50px); precio de la línea en negrita a la dcha + icono de papelera. Datos de ejemplo: Camisa Oxford Corona (Talla M · Azul marino, 79,90€, fondo beige), Pantalón sastre Bruma (Talla 40 · Verde botella, 89,90€, verde salvia), Vestido midi Noble (Talla S · Crema, 119,90€, azul grisáceo).
- **Derecha (≈30%, `position: sticky` al hacer scroll):** tarjeta blanca "Resumen del pedido" (Playfair): Subtotal (3 artículos) 289,70€ · Envío 3,90€ · Descuento por donación −X€ (solo si se donó en Ayuda; es el 10% del subtotal) · línea separadora · "Total" en negrita grande · "Código de descuento" (input "Introduce tu código" + botón borde marino "Aplicar") · botón marino ancho "Finalizar compra" (→ `pago.html`) · enlace verde centrado "Seguir comprando" (→ `catalogo.html`).
- **Interacción:** la cesta se lee de `localStorage` (compartida entre URBAN y PREMIUM). − / + cambian cantidad y recalculan todo; la papelera quita la línea con animación de salida (altura a 0 + fundido); los importes cambian con una animación corta de contador numérico; el "Cesta (n)" de la cabecera muestra el nº real de artículos. Cesta vacía: mensaje "Tu cesta está vacía" + botón al catálogo.

### 07 — Diseña tu outfit
Confirmado con capturas nítidas `07-outfit-1.png` / `07-outfit-2.png` (ya no hay dudas aquí). En el menú, "Diseña tu outfit" activo.
- Título "Diseña tu outfit" (Playfair grande) + "Elige prendas de tu armario digital y comprueba si quedan bien juntas."; arriba a la dcha, botón borde marino "Guardar outfit".
- 3 columnas (≈25% / 37% / 33%):
  - **Izquierda**, tarjeta blanca "Mi armario digital" (Playfair). Filtros píldora: Todo (marino, activo) · Arriba · Abajo · Calzado. Lista con miniatura ≈80px + nombre en 2 líneas + precio gris + botón borde "Usar": Camisa Oxford Corona 79,90€ (fondo beige), Pantalón sastre Bruma 89,90€ (verde salvia), Blazer Mar Azul 149,90€ (beige), Vestido midi Noble 119,90€ (azul grisáceo). Nota gris al final: "Las prendas llegan aquí desde el buscador con el botón Añadir al armario."
  - **Centro**, panel beige `#E9E0CD` con borde fino, alto ≈640px. Texto pequeño arriba: "Zona de prueba: elige prendas y míralas sobre el muñeco". Muñeco plano centrado: cabeza círculo beige `#D8CBB2`, cuello y brazos beige, camiseta marina con corona verde salvia en el pecho, pantalón verde `#3F6B52` largo con línea central de piernas, zapatillas marinas redondeadas. **Construir en SVG por capas** (cabeza/cuerpo, prenda superior, prenda inferior, calzado) para poder cambiar cada prenda por separado.
  - **Derecha** "Prendas del outfit" (Playfair): 3 tarjetas blancas, cada una con miniatura ≈90px, etiqueta en píldora beige (Superior/Inferior/Calzado), nombre, precio gris, botón borde "Cambiar" y enlace verde "Similares": Superior – Camisa Oxford Corona 79,90€ · Inferior – Pantalón sastre Bruma 89,90€ · Calzado – Zapatillas Corona 89,00€. Debajo, caja beige "Opciones similares a la camisa" con 4 miniaturas de camiseta (marina, beige, verde, marina grisácea) + texto "Toca una opción para intercambiarla en el muñeco."
- Abajo, barra ancha beige con borde: "Total del outfit · 3 prendas" y debajo "258,80 €" en Playfair grande; a la dcha botón marino con icono de bolsa "Añadir todo al carrito".
- **Interacción:** pulsar "Usar" (o una opción similar) cambia esa capa del muñeco con animación (FLIP o crossfade + escalado ligero) y actualiza la tarjeta correspondiente + el total. "Añadir todo al carrito" suma las 3 prendas a la cesta compartida (`localStorage`) y actualiza "Cesta (n)" de la cabecera con una pequeña animación del contador — esta es la excepción "media" dentro de las animaciones suaves que ya se documentó en §4.

### 08 — Ayuda y donación
Confirmado con captura nítida `08-ayuda.png` (menú: "Ayuda" activo):
- Arriba: título "Centro de ayuda" (Playfair grande) + párrafo gris de 2 líneas (**DUDA:** la captura no lo muestra, texto provisional pendiente).
- 2 tarjetas blancas del mismo ancho, borde fino beige, radio ≈6px, padding ≈40px. Mismo estilo de formulario que Acceso: etiquetas DM Sans medium pequeña, campos ≈54px, borde beige, radio ≈4px, flecha de select fina a la derecha.
- **Izquierda — "Devoluciones e incidencias"** (Playfair): pestañas píldora "Devolución" (marino, activa) · "Problema con una prenda" · "Problema con un pedido" (borde beige). Select "Pedido" ("Selecciona un pedido"), select "Prenda" ("Selecciona la prenda"), select "Motivo" ("Elige un motivo"), textarea "Cuéntanos qué ha pasado" (≈136px, "Describe el problema con el mayor detalle posible"), zona de subida con borde discontinuo (≈88px, icono flecha arriba + "Arrastra una foto o haz clic para subirla"), botón marino ancho "Enviar solicitud".
- **Derecha — "Dona tu ropa"** (Playfair): texto gris "Entrega prendas en buen estado y recibe un descuento para tu próxima compra." Select "Tipo de prenda" ("Camisetas, pantalones, abrigos…"); en 2 columnas, input "Cantidad" ("Nº de prendas") y select "Estado de las prendas" ("Buen estado"); select "Punto de entrega" ("Tienda MAL CRIADO · Sevilla centro"). Caja beige `#E9E0CD` con radio: "10 %" en Playfair verde `#3F6B52` grande a la izda, "Descuento estimado" (negrita marina) + "En tu próxima compra por cada bolsa donada" (gris) a la dcha. Check "Acepto las condiciones de la donación". Botón marino ancho "Enviar donación".
- **Interacción** (todo en el navegador, sin servidor): las pestañas cambian el texto/opciones de los selects según el tipo de incidencia. La subida de foto solo genera una vista previa local; acepta jpg/png/webp hasta 5 MB y no envía nada a ningún sitio. "Enviar donación" activa el 10% de descuento en cesta y pago (guardado en `localStorage`) y muestra un aviso de confirmación animado.

### 09 — Gestión · Turnos (`gestion-turnos.html`)
Confirmado con captura nítida `gestion-turnos.png`:
- "Gestión de la tienda" + pestañas píldora: "Turnos semanales" (marino, activa) y "Artículos y proveedores" (borde).
- **Izquierda (≈65%):** cabecera blanca "Semana del 16 al 22 de noviembre" (Playfair) + "Arrastra un empleado desde la lista hasta el turno"; a la dcha flechas ‹ › (botones cuadrados con borde) + botón marino "Guardar turnos". Tabla con fondo beige: columnas Lun 16 · Mar 17 · Mié 18 · Jue 19 · Vie 20 · Sáb 21 (debajo "10:00–21:00") y Dom 22 ("Cerrado"). Filas "Mañana 10–15" y "Tarde 16–21". Celdas blancas con píldoras verde salvia (texto verde oscuro) con el nombre del empleado y debajo una píldora de borde discontinuo "+ Asignar"; domingo solo "Cerrado".
  Datos: Mañana → Lun Lucía/Ana, Mar Lucía/Carlos, Mié Ana/Iván, Jue Lucía/Carlos, Vie Ana/Iván, Sáb Carlos/Ana. Tarde → Lun Carlos/Iván, Mar Ana/Iván, Mié Carlos/Lucía, Jue Ana/Iván, Vie Lucía/Carlos, Sáb Lucía/Iván.
- **Derecha (≈35%):** "Empleados" (Playfair) + "Los no disponibles aparecen en otro color". Tabla (cabecera beige: Empleado | Estado | Días de descanso): Lucía Martín (Dependienta) – Disponible – 3 días (verde) · Carlos Pérez (Encargado) – Disponible – 1 día (rojo) · Ana Romero (Dependienta) – Disponible – 2 días (verde) · Sergio Torres (Almacén) – Vacaciones (texto/fila ámbar) – "—" · Marta Gil (Dependienta) – Baja (ámbar) – "—" · Iván López (Dependiente) – Disponible – 0 días (rojo). "Disponible" en píldora beige. Regla: verde si ≥2 días de descanso, rojo si <2, fila ámbar si no disponible. Debajo, leyenda de los 3 colores.
- **Interacción:** arrastrar un empleado de la lista a "+ Asignar" (drag & drop en JS vanilla) y que los días de descanso se recalculen.

**Construido.** Nota de implementación: el cuadrante transcrito y los "días de descanso" de la tabla de Empleados son dos datos independientes en la captura — si los descansos se calculasen a partir de este cuadrante de ejemplo, saldría 0 para todo el mundo (los 4 empleados rotan mañana/tarde cubriendo los 6 días), lo que no cuadra con la tabla. Para que el drag & drop tenga un efecto real sin inventar un cuadrante distinto al dado, los días de descanso arrancan en el valor exacto de la captura (3/1/2/—/—/0) y bajan en 1 (mínimo 0) cada vez que se asigna a ese empleado un turno nuevo.

### 10 — Gestión · Artículos y proveedores
Confirmado con captura nítida `10-gestion-articulos.png`:
- Arriba igual que 09: "Gestión de la tienda" + pestañas píldora, aquí "Artículos y proveedores" activa (marino), "Turnos semanales" con borde.
- **Izquierda (≈62%):** barra con buscador (lupa, "Buscar artículo o referencia", ≈420px) + filtros píldora "Todos" (activo) · "Stock bajo" · "En estantería" + botón marino "+ Añadir artículo" a la dcha. Tabla en tarjeta (cabecera beige: Artículo | Ref. | Localización | Precio | Stock; filas blancas ≈80px): Camisa Oxford Corona · MC-1001 · Pasillo 2 · Estante B · 79,90€ · 42 uds. / Pantalón sastre Bruma · MC-1002 · Pasillo 3 · Estante A · 89,90€ · 8 uds. (bajo) / Vestido midi Noble · MC-1003 · Pasillo 1 · Estante C · 119,90€ · 17 uds. / Blazer Mar Azul · MC-1004 · Pasillo 4 · Estante A · 149,90€ · 5 uds. (bajo) / Polo piqué Corona · MC-1005 · Pasillo 2 · Estante A · 49,90€ · 63 uds. / Vaquero Tinta · MC-1006 · Pasillo 3 · Estante D · 69,90€ · 12 uds. Miniatura ≈55px por fila; stock en píldora verde si ≥10, roja con "· bajo" si <10; enlace verde "Editar".
- **Derecha (≈32%):** tarjeta "Pedido a proveedores" (Playfair): "Completa el pedido y envíalo al proveedor." · select Proveedor ("Textiles del Sur") · filas Artículo/Cantidad (select + input, ej. Camisa Oxford Corona ×40, Pantalón sastre Bruma ×25) · enlace verde "+ Añadir otro artículo" · textarea "Notas para el proveedor" ("Plazo de entrega, tallas, etc.") · separador · "Total estimado" + importe grande en negrita · botón marino ancho "Enviar pedido" + botón borde ancho "Guardar borrador".
- **Lógica:** el total estimado usa el **precio de coste** (campo `coste` ya añadido a `datos.js`), no el de venta. Filtros "Stock bajo" (<10) y "En estantería"; buscador por nombre o referencia; "+ Añadir otro artículo" añade fila con animación; el total se recalcula al cambiar artículo/cantidad.

**Construido.** La tabla de inventario lee de `datos.js` los productos que tienen campo `ref` (son exactamente los 6 de la captura: se añadieron `ref`/`localización`/`stock` a Camisa Oxford Corona, Pantalón Sastre Bruma, Vestido Midi Noble y Blazer Mar Azul, y se crearon dos productos nuevos — Polo Piqué Corona y Vaquero Tinta — para los dos que faltaban). El resto del catálogo no lleva esos campos y no aparece en esta tabla.

#### Acceso de empleados a Gestión (simulación, sin servidor)
Para que 09 y 10 no queden abiertas a cualquiera, se añadió un acceso de empleados **puramente de demostración**:
- Enlace pequeño "Acceso empleados" en el pie de las 14 páginas → `acceso.html?rol=empleado`.
- En `acceso.html`, ese parámetro cambia el título de la tarjeta izquierda a "Acceso empleados", oculta la tarjeta de registro y muestra una nota con las credenciales de demo (`admin@malcriado.es` / `Demo2026`).
- Si el correo y la contraseña introducidos coinciden con esas credenciales (en **cualquier** variante de la página, con o sin `?rol=empleado`), se guarda `sessionStorage.malcriado_rol = 'admin'` y se redirige a `gestion-turnos.html` en vez de a la portada.
- `gestion-turnos.html` y `gestion-articulos.html` comprueban ese rol al cargar (vía `data-requiere-rol-empleado` en el `<body>`); si no está, redirigen de vuelta a `acceso.html?rol=empleado`. Un botón "Cerrar sesión" en su cabecera borra el rol y vuelve a Inicio.

**Importante — esto NO es seguridad real.** La contraseña `Demo2026` está escrita tal cual en `js/acceso.js`, visible para cualquiera que abra el código fuente o las herramientas de desarrollador, y el "rol" vive en `sessionStorage`, que el usuario puede editar a mano. En un sitio real esta comprobación iría siempre en el servidor: por ejemplo PHP guardando solo el hash de la contraseña (`password_hash()`/`password_verify()`) y gestionando la sesión con `session_start()` y una cookie de sesión (`httpOnly`), nunca comparando contraseñas en el JavaScript del navegador.

### 11 — Acceso
Confirmado con captura nítida `11-acceso.png` (ya no hay dudas en esta pantalla):
- Título "Accede a tu cuenta" (Playfair grande) + subtítulo: "Entra para ver tus pedidos, tu armario digital y tus outfits guardados, o crea una cuenta en un minuto." (DM Sans, gris).
- 2 tarjetas blancas del mismo ancho, borde fino beige, radio ≈6px, padding ≈40px. Etiquetas de campo en DM Sans medium pequeña; inputs altos ≈54px, borde beige, radio ≈4px.
- **Izquierda — "Ya tengo cuenta"**: Correo electrónico (placeholder "tucorreo@ejemplo.com"), Contraseña ("Tu contraseña"), check "Recordarme" a la izda + enlace verde "¿Has olvidado la contraseña?" a la dcha, botón marino ancho "Iniciar sesión", separador con "o" en medio, botón blanco con borde marino "Continuar con Google" (**solo visual, sin login real ni claves de API** — no se implementa OAuth de verdad).
- **Derecha — "Soy nuevo en MAL CRIADO"**: Nombre y apellidos ("Tu nombre completo"), Correo electrónico ("tucorreo@ejemplo.com"), Contraseña ("Mínimo 8 caracteres"), "¿Qué zona te interesa más?" con las píldoras URBAN (borde) / PREMIUM (marino, activa por defecto) + texto pequeño gris "Podrás cambiarla en cualquier momento desde la cabecera.", check "Acepto las condiciones y la política de privacidad", botón marino ancho "Crear cuenta".

### 12 — Finalizar compra (`pago.html`)
Confirmado con captura nítida `12-finalizar-compra.png`:
- Migas "Inicio / Cesta / Finalizar compra". Título "Finalizar compra" (Playfair grande) +, a la dcha y misma altura, indicador de 3 pasos unidos por línea fina: ①Envío y ②Pago en círculo marino con nº blanco, ③Confirmación en círculo con borde y texto gris.
- **Izquierda (≈63%):** 3 tarjetas apiladas (borde beige, radio, padding ≈32px, ≈24px entre ellas), títulos Playfair:
  - **"1 · Datos de envío":** fila Nombre y apellidos ("Tu nombre") | Teléfono ("600 000 000"); Dirección ("Calle, número, piso") ancho completo; fila de 3: Código postal ("41000") | Ciudad ("Sevilla") | Provincia (select "Sevilla").
  - **"2 · Método de envío":** 3 opciones radio en cajas con borde (elegida con fondo beige y borde marcado): Envío estándar — "Entrega en 3-5 días laborables" — 3,90€ (seleccionada) · Envío exprés — "Entrega en 24 horas" — 6,90€ · Recogida en tienda — "Tienda MAL CRIADO · Sevilla centro" — Gratis.
  - **"3 · Método de pago":** píldoras Tarjeta (marino, activa) · Bizum · PayPal; "Número de tarjeta" ("0000 0000 0000 0000") ancho completo; fila Titular ("Nombre como aparece en la tarjeta") | Caducidad ("MM / AA") | CVV ("123"); nota con candado: "Pago seguro. No guardamos los datos de tu tarjeta."
- **Derecha (≈33%, sticky):** tarjeta "Tu pedido" (Playfair): 3 líneas (miniatura ≈56px + nombre negrita + "Cantidad 1" gris + precio dcha): Camisa Oxford Corona 79,90€ · Pantalón sastre Bruma 89,90€ · Vestido midi Noble 119,90€. Subtotal 289,70€ · Envío estándar 3,90€ · Descuento por donación −X€ (misma regla que en Cesta) · separador · "Total" + "283,60€" negrita grande · check "Acepto las condiciones de compra" · botón marino ancho con candado "Pagar 283,60 €" (importe dentro del botón, se actualiza) · nota gris pequeña "Al pagar recibirás un correo con tu código de pedido (MC-…)." (texto tal cual se ve en la captura).
- **Lógica (todo simulado en el navegador):** lee la cesta de `localStorage`; cambiar método de envío recalcula envío/total/texto del botón; con Bizum/PayPal se ocultan los campos de tarjeta con transición. Validación básica antes de pagar (campos obligatorios, CP de 5 cifras, tarjeta de 16 dígitos agrupados de 4, MM/AA, CVV de 3). **Seguridad:** los datos de tarjeta no se guardan en `localStorage` ni se envían a ningún sitio; inputs con `autocomplete="cc-number"/"cc-exp"/"cc-csc"`, se vacían al pagar — demo sin pasarela real ni claves. "Pagar" vacía la cesta, genera un código `MC-XXXX` y lleva a `perfil.html` (de momento; el paso ③ Confirmación queda preparado para su propia pantalla más adelante).

---

## 4. Propuesta de animaciones (estilo inmersivo)

Librerías: **GSAP + ScrollTrigger** para las animaciones de scroll/estado, **Lenis** para smooth-scroll global en todas las páginas (base suave, no solo en las "fuertes").

### Fuertes

- **01 Inicio**
  - Lenis activo en toda la página.
  - Hero: entrada con stagger (antetítulo → título línea a línea → párrafo → botones) + la imagen `logos-unidos.png` entra con parallax/scale ligero al hacer scroll.
  - "Compra por categoría" y "Lo más vendido": `ScrollTrigger` con `stagger` por tarjeta (fade + translateY), scrub ligero para que el reveal siga la posición del scroll.
  - Banda de donación: pin corto con fondo que se expande/cambia de tono al entrar en viewport.

- **04/U1 Catálogo**
  - Rejilla de producto con `stagger` de entrada al cargar/filtrar (no solo on-scroll: también al aplicar filtros, para que la rejilla "respire" cada vez que cambia el resultado).
  - Filtros laterales con transición de altura suave en acordeones (Categorías/Talla/Color/Precio) vía GSAP, no solo CSS.
  - Slider de precio con feedback de arrastre animado (escala del thumb al arrastrar).

- **05/U2 Ficha de artículo**
  - Cambio de imagen principal al seleccionar miniatura: crossfade + leve zoom, sin salto de layout.
  - Selector de talla/color con micro-bounce al seleccionar.
  - Acordeones (Composición/Envíos) con altura animada.
  - Bloque de opiniones: reveal en scroll con stagger por tarjeta de opinión.

- **Cambio URBAN ↔ PREMIUM (toda la web)**
  - Al pulsar la píldora del selector: transición de "piel" con un overlay de color que cubre viewport (marino↔negro) tipo cortina, cross-dissolve de tipografías y de las imágenes de producto visibles, y la píldora del selector se desliza con `elastic.out`. Debe sentirse como cambiar de "modo", no como un refresco de página.
  - Mantener la transición desacoplada del routing: es un cambio de tema (clase/atributo en `<html>` o similar), no una navegación, para que no rompa el scroll ni el estado del Lenis.

### Suaves (resto: 02, 03, 06, 07, 08, 09, 10, 11, 12)

- Lenis para scroll suave, sin pines ni scrub.
- Fade + translateY corto (≈20px) al entrar cada bloque/tarjeta en viewport, sin stagger agresivo.
- Transiciones de estado (hover en botones, apertura de acordeones en 08, cambio de pestaña en 07/09/10, pasos del checkout en 12) con duración corta (150-250ms), sin scroll-jacking.
- 07 Diseñador de outfit: única excepción "media" dentro del grupo suave — al pulsar "Usar"/"Quitar" la prenda vuela (FLIP) desde la lista de armario hasta el muñeco/panel de prendas del outfit, porque es el único movimiento que comunica la acción (mover prenda), no decoración.

---

## 5. Pendiente

- Confirmar las dudas marcadas en §2 antes de maquetar esas pantallas.
- **Stack confirmado:** HTML + CSS + JS vanilla, sin build ni npm. Un `.html` por pantalla en la raíz, `css/` (`base.css`, `componentes.css` + uno por pantalla), `js/` (`animaciones.js` común + uno por pantalla), `js/datos.js` con el array de prendas de ejemplo. GSAP + ScrollTrigger + Lenis por CDN. Zona (`zona-urban`/`zona-premium`) y cesta compartida en `localStorage`, envuelto en try/catch. Respeta `prefers-reduced-motion`.
- **Logo de cabecera, simplificación deliberada:** se ha maquetado como corona (símbolo `♛`) + texto "MAL/CRIADO" apilado con CSS, no como el wordmark ilustrado/grafiti real de las capturas (eso requeriría un SVG a medida y, en URBAN, una fuente display tipo grafiti que no está cargada). Sirve como placeholder fiel en color y disposición; si se quiere el logo pixel-perfect hay que maquetar un SVG para cada zona.
