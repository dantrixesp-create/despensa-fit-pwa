# MIDA — Project Brief & Memoria Maestra

> **Estado:** Fase 0 (Cimientos, validación de marca y entorno HTTPS)  
> **Nombre candidato:** `Mida` (sujeto a comprobación registral en OEPM/EUIPO/TMview y disponibilidad de dominios)  
> **Última actualización:** Diciembre 2026  

---

## 1. Visión y Propuesta de Valor
Aplicación web progresiva (PWA) para cocinar con lo que tienes en casa, leer etiquetas con honestidad (sin marketing de supermercado) y comparar precios reales por kilo/unidad en cadenas españolas (Mercadona, Lidl, Dia, Carrefour, Spar y Alcampo).

* **Público real:** Persona que entrena con regularidad, estudia o trabaja, va con prisa al súper y rechaza dietas restrictivas o apps punitivas.
* **Subtítulo funcional propuesto:** `Mida — Recetas, macros y comparador de súper`
* **Tono:** Honesto, cercano, constructivo y práctico. Cero culpa alimentaria.

---

## 2. Forma de Trabajo (Acuerdo de Socios)
* Rol crítico y neutral: cuestionar cualquier decisión que reste claridad, rendimiento, contraste o viabilidad comercial, proponiendo siempre una alternativa concreta.
* **Research Gate obligatorio:** antes de cerrar decisiones sensibles de cada fase (APIs, librerías, compatibilidad iOS Safari, marcas), verificar datos actuales en fuentes oficiales.
* Paso a paso modular: sin parches en cascada ni promesas técnicas irreales (p. ej., nunca inventar precios automáticos de supermercados).

---

## 3. Principios Psicológicos y de UX
1. **Fatiga decisional baja:** la portada prioriza **3 atajos contextuales** (*Rápido en 10 min*, *Con tu nevera*, *Chollo proteico*); el catálogo completo queda a un toque.
2. **Sin "efecto qué más da":** mensajes constructivos, nunca alertas culpabilizantes en rojo para calorías o grasas.
3. **Dopamina útil (*Smart Shopper Bias*):** mostrar siempre **`€/kg` o `€/100 g`** y el valor práctico del producto (*g de proteína*, *€/ración*).
4. **Fotos limpias de comida:** sin filtros ni velos borrosos que apaguen el apetito.
5. **Ley de Jakob (Moderno-Clásico):** patrones clásicos innegociables (navegación inferior clara en móvil, barra superior limpia en escritorio, lupa visible, botón volver siempre accesible).
6. **Contexto real de luz:** **Modo Claro editorial** como base (legible bajo fluorescentes del súper) + **Modo Nocturno** para cocinar o usar de noche.
7. **Fricción mínima:** flujos clave en **<= 2 toques** (tocar tiempo en un paso -> inicia temporizador; escanear -> ficha instantánea).

---

## 4. Dirección de Diseño e Identidad
* **Estilo:** Moderno-Clásico ("Editorial Suizo + Cristal de Precisión").
* **Regla de Liquid Glass (máximo 15 % de la pantalla):**
  * **85 % sólido y de alto contraste:** tarjetas de recetas, ingredientes, precios, tablas y texto.
  * **15 % Liquid Glass:** solo capas que flotan encima del contenido (navegación flotante, píldora de temporizador activo, botón principal de pre-portada, HUD de cámara y modales).
* **Jerarquía de Animaciones:**
  * *En reposo (sin hover):* permitido **solo en 1 foco principal por pantalla** (p. ej., barrido sutil en el CTA principal de la pre-portada, anillo de respiración en *Escanear* o temporizador activo). Resto quieto.
  * *Hover (escritorio):* elevación sutil (`2 px`), transición fina de borde/icono.
  * *Tap (móvil/escritorio):* respuesta táctil de muelle (`scale(0.96)`).
  * *Animaciones firma:* apertura con isotipo SVG trazado (`stroke-dashoffset`), `View Transitions` entre tarjeta y ficha de receta, anillo SVG vivo del temporizador, mira láser + barra Nutri-Score animada en el escáner, `skeleton shimmer` en carga de fotos y respeto a `prefers-reduced-motion`.
* **Tipografía (sustituye a Georgia):**
  * Títulos y marca: `Plus Jakarta Sans` (alternativa: `Bricolage Grotesque`).
  * Interfaz y lectura: `DM Sans` / `Inter`.
  * Precios, macros y temporizadores: `JetBrains Mono` o `tabular-nums`.
* **Iconografía:** **0 emojis en la UI.** Solo iconos vectoriales lineales (`Lucide`, trazo `1.75 px`).
* **Isotipo candidato:** `m` geométrica con muesca de vaso medidor (alternativas: balanza de una línea / lente de precisión).
* **Paleta provisional:**
  * **Claro de Mercado (default):** Lienzo `#F3F5F2` · Tarjeta `#FFFFFF` (borde `#E1E6E0`) · Tinta `#111815` · Albahaca/Déficit/Nutri A `#0D9459` · Brasa/Calórico/Timer `#EA580C` · Frambuesa/Capricho `#9D2B5B` · Oro ahorro `#EAB308`.
  * **Cocina Nocturna (modo oscuro):** Lienzo `#0D1210` · Superficie `#161E1A` · Tinta `#F1F5F2` · acentos calibrados para no vibrar sobre oscuro.

---

## 5. Deuda Técnica y Bugs Heredados a Resolver en Fase 1
* `super-modal.css` transparente por pérdida de variables heredadas de `styles.css`.
* `.toggle-switch` (*Pantalla siempre encendida*) caído a checkbox nativo sin estilo.
* Buscador de súper sin `<img>` en las tarjetas + búsqueda demasiado rígida en Open Food Facts (ej. *"Caballa al natural en lata Dia"*).
* Calibración excesivamente generosa del Nutri-Score Honesto (casos de `100/100` poco realistas).
* Revisión de emparejamientos erróneos en fotos de recetas (ej. *Tostadas de aguacate, huevo y pavo* mostrando desayuno inglés).
* Migración progresiva de cachés/catálogo desde `localStorage` hacia `IndexedDB`.

---

## 6. Especificación de las 2 Funciones Estrella (Fase 3)
* **Temporizador integrado de cocina:**
  * Detección automática de tiempos dentro del texto de cada paso (`7 min`, `4 min 30 s`, etc.) + botón manual.
  * Anillo circular SVG a 60 fps (`stroke-dashoffset`), dígitos tabulares, controles grandes (`Pausa`, `+1 min`, `Reiniciar`).
  * Píldora flotante multi-temporizador si navegas fuera de la receta.
  * Aviso con Web Audio API + `navigator.vibrate` (cuando el navegador lo soporte) + *Wake Lock* recomendado por suspensión de pestañas en segundo plano en iOS Safari.
* **Escáner inteligente de código de barras (EAN-13 / EAN-8):**
  * Solo operativo bajo `https://` o `localhost` (requiere `getUserMedia`).
  * Rama 1 — EAN en base local: abre nuestra ficha completa con comparativa y precio guardado.
  * Rama 2 — EAN nuevo: consulta Open Food Facts (`api/v2/product/{EAN}.json`), rellena foto frontal/etiqueta + macros, anima la barra Nutri-Score en tiempo real y ofrece teclado numérico rápido para que el usuario anote el **precio real de estantería**, elija cadena y lo guarde (con fecha de registro) en su catálogo.

---

## 7. Arquitectura y Roadmap por Fases
* **Fase 0 — Cimientos, Marca y HTTPS:** validación oficial de `Mida`, `PROJECT_BRIEF.md`, copia de seguridad, salida de `file:///` (`localhost` + GitHub + Cloudflare Pages / Netlify).
* **Fase 1 — Reparación limpia y Design System:** tipografía real, `Lucide` (0 emojis), tokens Claro/Oscuro, Liquid Glass puntual, fix de modal/toggle/Nutri-Score, limpieza de fotos erróneas, mover CSS obsoleto a `_legacy`.
* **Fase 2 — Vistas reconstruidas y fotos en súper:** pre-portada refinada, portada con 3 atajos, recetario en dos columnas, detalle con color por objetivo, fotos reales con `skeleton shimmer` en tarjetas del súper, `€/kg` y migración a `IndexedDB`.
* **Fase 3 — Temporizador flotante + Escáner de cámara:** librerías actuales validadas para iOS Safari, pruebas físicas con cámara y cocción real.
* **Fase 4 — Nivel Startup:** lista por pasillos + total estimado del carrito, filtro de alérgenos, alternativas más sanas/baratas del mismo súper, sustitutos de ingredientes, macros estimados por receta y backup exportar/importar `.json`.
* **Fase 5 — Salto opcional:** migración a **Vite** + backend compartido (p. ej. **Supabase**) si se decide abrir la app a usuarios públicos.