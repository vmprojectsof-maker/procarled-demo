# Pro CarLed — demo web

Demo de venta para Pro CarLed (procarled.net), tienda de iluminación LED automotriz en Honduras.

## Cómo verlo

```powershell
node procarled/serve.js
```

Abrir http://localhost:5590 (necesita internet: fotos, fuentes y GSAP/Lenis vienen de CDN).

## Qué tiene

- Intro: el logo se enciende como un faro (cuadros, PRO parpadea, CAR sube, destello).
- Hero: al bajar, la foto nocturna pasa de luz halógena amarilla a LED blanca.
- Comparador halógeno vs LED: carretera nocturna dibujada en canvas, se arrastra.
- Buscador "¿Qué LED usa mi carro?": marca → modelo → año → medida y producto.
- Catálogo con selector de medida, filtros, ofertas y agotados ("Avisarme cuando llegue").
- Cómo comprar, opiniones, preguntas frecuentes.
- Contacto: arma el mensaje de WhatsApp en vivo.
- Chat flotante: respuestas rápidas y reconoce marca/modelo/año escritos.

## Pendiente con el cliente

1. **Número de WhatsApp.** El sitio actual no lo publica. Ponerlo en `data.js` (`WA`).
   Mientras sea `50400000000`, los botones muestran el mensaje en un aviso en vez de abrir WhatsApp.
2. **Tabla de compatibilidad real.** La de `data.js` (`fitment`) es de ejemplo.
3. **Fotos grandes.** La foto del hero mide 1000 px; con una de 2000 px o más se ve mucho mejor.
4. Confirmar el correo de contacto (el de la política de privacidad es `uzuzgames@gmail.com`).
5. Productos de la página 2 del catálogo de Shopify (no se incluyeron).

Las imágenes se cargan directo del CDN de Shopify de procarled.net.
