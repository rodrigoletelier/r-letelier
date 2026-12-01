# Rodrigo Letelier — Marketing Turístico

Contexto del proyecto para Claude Code. Leer al inicio de cada sesión.

## Quién es Rodrigo

Rodrigo Letelier es administrador en ecoturismo con 10 años de experiencia en marketing digital. Está construyendo su marca personal como **especialista en marketing turístico para Latinoamérica**, enfocado en:

- Lodges
- Hoteles boutique
- Experiencias turísticas de naturaleza

## Posicionamiento

**Promesa**: más reservas directas para empresas turísticas, menos dependencia de OTAs.

**Diferenciador**: "Turismo primero, marketing después." Su formación en ecoturismo le permite entender la venta de experiencias turísticas desde adentro, no solo desde la plataforma de publicidad.

**Mercado**: empresas turísticas en distintos países de Latinoamérica. Trabaja desde Chile pero apunta internacionalmente. Trabaja en español e inglés.

**Clientes actuales**: Wasai Lodge & Expeditions (Tambopata, Perú), Wildtrip (turismo aventura) y FlashpackerConnect (trekkings por el mundo, viajeros de EE.UU.; caso publicado en la web con permiso de Brandon, 01-dic-2026).

## Stack técnico

- **HTML + CSS + vanilla JS** en un solo archivo (`index.html`)
- Sin frameworks, sin build process
- Fuentes: Fraunces (serif, para titulares) e Inter (sans, cuerpo) — vía Google Fonts
- Imágenes en `/assets/` (webp y jpg)
- Animaciones CSS suaves, sin librerías externas
- Favicon (logo RL) en la raíz: favicon.ico, favicon-96x96.png, favicon-192x192.png y apple-touch-icon.png, enlazados en las 4 páginas. Es lo que Google muestra en los resultados. JSON-LD WebSite con nombre "Rodrigo Letelier" en ES y EN

## Hosting y dominios

- **Hosting**: Vercel (cuenta personal de Rodrigo)
- **Repositorio GitHub**: `r-letelier` (en cuenta personal)
- **Dominio**: rodrigoletelier.cl (NIC.cl), conectado a Vercel y en producción
- **Versión en inglés**: publicada en /en/. Las antiguas /diagnostico/ y /en/diagnostic/ redirigen (301, en vercel.json) a la caja del diagnóstico en la portada

## Paleta de colores

```css
--green-950: #071a13;   /* verde más profundo, fondos oscuros */
--green-900: #0d2b20;
--green-800: #143d2d;
--green-700: #1f4d3a;
--green-500: #6f9464;   /* verde botones / acentos */
--sage:      #a6b891;   /* verde salvia, eyebrows */
--sand:      #f4f0e8;   /* fondo principal claro */
--sand-2:    #ebe3d5;   /* beige secundario */
--ink:       #1e2420;   /* texto principal */
--muted:     #657168;   /* texto secundario */
```

## Estructura de secciones

1. **Hero** — imagen generada con IA (assets/hero-lodge.jpg): balcón de lodge de lujo en la selva, mujer en bata mirando la niebla sobre las montañas con desayuno servido en primer plano. Object-position ajustado (62% 40%) para que el overlay oscuro caiga sobre la esquina del dormitorio (poco relevante) y deje visible la vista + la mesa. Antes era una foto de stock de una cabaña junto a un lago (07-sep-2026), y antes de eso una foto de Rodrigo en tren. Se cambió a esta imagen (08-sep-2026) porque comunica mejor la experiencia aspiracional del huésped que el hero debe vender — la foto personal de Rodrigo se dejó solo en "Sobre mí". Nota: es una imagen generada con IA, no una foto real ni de ningún cliente — imagen genérica aspiracional, no atribuida a Wasai ni a otro cliente. La insignia oficial de Google Partner (assets/google-partner.svg) se quitó del hero; irá más adelante en una futura sección de certificaciones. Los logos de Google Ads y Meta Ads van solo en el diagrama de Soluciones, no en las tarjetas.
2. **Problema** — 4 cards sobre fondo verde, cada ícono con su animación suave (comisión que se dibuja, radar que busca, flecha que cae, sol que se apaga y vuelve)
3. **Soluciones** (#soluciones, beige) — mapa conceptual animado (dónde busca el viajero: Google, redes, IA → tu sitio → reserva directa; cada tarjeta de arriba tiene su animación: búsqueda en Google que se escribe sola, reels con fotos de assets/reels/ (sin fotos de Wasaí ni Wildtrip, que ya salen en Casos) y constelación de Orión para la IA, en assets/solution-bg.js), 3 tarjetas en degradé de color (25-nov-2026): verde oscuro, verde salvia claro y blanca: Adquisición (Google/Meta Ads), Visibilidad (SEO + AEO, id #seo-aeo) y Conversión y tecnología (CRO · Tracking · IA, id #conversion; texto corto, del largo de las otras dos). Se vende como sistema completo, no herramientas sueltas. AEO sin prometer aparecer en la IA (la nota "Un buen posicionamiento ayuda, pero no garantiza…" bajo la cadena se quitó a pedido de Rodrigo, 24-nov-2026); medición ligada al motor de reservas y al equipo comercial, no solo a consultas, cadena "El SEO no pasó de moda. Cambió de forma." (el bloque "Todos los meses / Distintos focos" se movió a una pregunta del FAQ, 25-nov-2026). Bajo el diagrama, "Tu sitio web" y "Reserva directa" van uno debajo del otro, con la insignia animada "Reserva confirmada". El diagnóstico gratis (#diagnostico) ya no va aquí: se movió más abajo (1-dic-2026), ver Auditoría
4. **Metodología / Cómo trabajo** (verde) — 4 etapas en línea de tiempo (círculos numerados, sin tarjetas). Debajo, "+ Asesoría constante"
5. **Casos de éxito** (beige, sin sobretítulo) — FlashpackerConnect (primero), Wasai y Wildtrip con fotos reales, logos y link "Visitar [sitio] ↗". Flashpacker sin cifras: planificación, estructura y gestión de Google Ads, tracking y conversiones, y campañas para nuevos destinos internacionales (Brandon dio permiso el 01-dic-2026)
6. **Sobre mí** (verde) — texto + foto de Rodrigo en la cordillera (rodrigo-montana-naranja.jpg)
7. **Auditoría de campañas** (#auditoria, beige) — arriba va la caja verde del diagnóstico gratis (#diagnostico, assets/diag-inline.js), movida aquí el 1-dic-2026 para que el visitante no se detenga a auditar su web antes de conocer la propuesta; más adelante irá a una página interna de herramientas. Luego texto + 3 pasos en línea vertical y CTA WhatsApp
8. **FAQ** (verde) — 10 preguntas con acordeón (incluye "¿Qué es el AEO?"). El JSON-LD FAQPage del <head> replica estas preguntas: si cambias una, actualiza ambos
9. **CTA final** (beige) — caja verde con el formulario de contacto dentro (texto a la izquierda, formulario a la derecha; en móvil apilado). Sin botón de llamada: el WhatsApp queda en el botón flotante

**Fondos**: alternar siempre beige / verde entre secciones.

**Estilo visual**: preferir mapas conceptuales, íconos y animaciones suaves sobre bloques largos de texto.

## Decisiones de diseño importantes (NO revertir)

- **Una sola foto personal en la web**: foto de Rodrigo en la cordillera en "Sobre mí" (con texto al lado). El hero usa una imagen generada con IA (balcón de lodge, no una foto real ni de Rodrigo) — decisión tomada 07-sep-2026 tras feedback de un consultor de marketing turístico, para que el hero venda la experiencia/problema del cliente y no a Rodrigo. No volver a poner una foto personal en el hero.
- El WhatsApp flotante usa el verde oficial de la marca WhatsApp (`#25D366`), no el verde del sitio — así se reconoce de inmediato como WhatsApp.
- **Marca personal**, no estudio. Esto puede cambiar a futuro pero por ahora es Rodrigo Letelier como persona.
- **Sin métricas atribuibles**. Rodrigo tiene pocos clientes y prefiere no exponer datos privados. Mostramos capacidades, no números.
- **Tono profesional pero cálido**. Nada de jerga de agencia, nada de promesas exageradas tipo "10x ROI".

## Contacto

- WhatsApp: +56 9 6617 0884 (formato URL: `wa.me/56966170884`)
- Email: hola@rodrigoletelier.cl

## Lo que falta / próximos pasos

- **Testimonios** de Wasai y Wildtrip cuando estén disponibles
- **Sección de resultados/métricas** cuando Rodrigo tenga más casos o pueda exponer datos
- **Email hola@rodrigoletelier.cl** — configurar el buzón (el dominio ya está conectado)
- **Sección de certificaciones** (Google Partner y otras) — la insignia ya está en assets/google-partner.svg
- **Blog o recursos** para SEO orgánico de palabras clave como "marketing turístico", "reservas directas hotel", etc.

## Lo que NO hacer

- No agregar más fotos personales de Rodrigo (evitar yoísmo) — la única foto personal que queda es la de "Sobre mí"
- No inventar métricas ni testimonios
- No usar fotos de stock genéricas para las secciones de Casos (esas llevan fotos reales de los clientes). El hero SÍ usa una foto de stock a propósito (ver "Decisiones de diseño importantes" arriba) — no revertir eso a la foto de Rodrigo en el tren.
- No prometer resultados específicos sin respaldo
- No revertir la marca a "Reserve Atelier" — ese fue un nombre anterior, ya descartado

## Diagnóstico (Tourism Growth Index)

- Motor de revisión: `api/diagnostico.js`. Velocidad: `api/velocidad.js`. Correo del informe: `api/informe.js`
- Cálculo del índice (pesos por área, tope de 90 % por área, topes por falta de redes o de contacto, niveles 75/50): **solo en `assets/tgi-score.js`**. Lo usan la portada (`assets/diag-inline.js`, ES y EN) y el correo. Un enlace con `?web=dominio` abre la portada y lanza el diagnóstico solo. No volver a copiar el cálculo en otro archivo
- Documentación completa para GPT: repo privado `rodrigoletelier/letequinesis`, `docs/claude/respuesta-NN.md`

## Convenciones de código

- Indentación: 2 espacios
- Comentarios mínimos en HTML (el código se explica solo)
- CSS organizado por secciones con comentarios `/* === SECCIÓN === */`
- IDs en kebab-case (`#sobre-mi`, `#casos`)
- Clases en kebab-case (`.problem-card`, `.case-image`)

## Tono de voz para copy

- Directo y claro, sin jerga de agencia
- Cálido pero profesional
- Frases cortas
- Verbos en presente
- Sin superlativos ("la mejor", "incomparable") ni clichés ("transformar tu negocio")
- Hablar de "viajeros", "huéspedes", "experiencias" — no de "users", "leads", "funnels"
