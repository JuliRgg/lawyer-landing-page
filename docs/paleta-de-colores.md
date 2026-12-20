# Paleta de colores — Landing page abogada

**Concepto:** *Confianza serena.* Una abogada tiene que transmitir dos cosas a la vez: **autoridad** (sé lo que hago, vas a estar protegido/a) y **cercanía** (podés hablarme). Por eso la paleta combina un azul marino institucional con neutros cálidos y un toque de dorado, en lugar del clásico negro + gris frío que se siente distante.

---

## 1. Paleta de marca

| Rol | Color | HEX | Por qué |
|---|---|---|---|
| Primario | Azul marino profundo | `#1B2A41` | El color más asociado a la confianza, la estabilidad y la seriedad. Es el estándar del sector legal y financiero: comunica "estás en buenas manos". Se usa en header, footer, títulos y bloques de autoridad. |
| Acento | Dorado champagne | `#B08D57` | Prestigio, trayectoria y éxito sin ostentación. Un dorado apagado (no amarillo) se ve elegante y aporta calidez femenina sin caer en el rosa estereotipado. |
| Acento (texto) | Dorado oscuro | `#8A6A3B` | Versión legible del dorado para usar como texto sobre fondo claro. |
| Fondo | Marfil | `#F8F5EF` | Más cálido y humano que el blanco puro; reduce la sensación "fría" de despacho. |
| Superficie | Blanco | `#FFFFFF` | Tarjetas de servicios y testimonios, para que se separen del fondo. |
| Borde / sección alterna | Arena | `#E7E1D6` | Separadores y fondos alternos entre secciones. |
| Texto principal | Grafito | `#2B2B2B` | Más suave que el negro puro, mejor lectura en párrafos largos. |
| Texto secundario | Gris medio | `#5C5C5C` | Bajadas, fechas, notas. |

### Proporción recomendada (regla 60-30-10)
- **60 %** neutros cálidos (marfil, blanco, arena)
- **30 %** azul marino (header, hero, footer, títulos)
- **10 %** acentos (dorado en detalles + verde WhatsApp en los CTA)

### Colores que evito y por qué
- **Rojo:** urgencia, peligro, conflicto. En temas legales aumenta la ansiedad del cliente.
- **Rosa / violeta fuerte:** encasilla a la profesional por género y le resta autoridad.
- **Naranja / amarillo saturado:** lectura informal o "low cost".
- **Negro puro como dominante:** se percibe frío, rígido y distante.

---

## 2. Botón de WhatsApp (canal principal de conversión)

WhatsApp es el canal donde el cliente realmente escribe, así que es **el CTA principal** de la página. Se respeta el verde oficial para que sea reconocible al instante.

| Uso | Fondo | Texto / ícono | Contraste |
|---|---|---|---|
| Botón con texto ("Escribime por WhatsApp") | `#25D366` | `#0B2E1F` (verde muy oscuro) | 7.43 : 1 ✅ AAA |
| Hover | `#1EBE5D` | `#0B2E1F` | ✅ |
| Botón flotante (solo ícono) | `#25D366` | Ícono blanco + sombra | Ícono de marca; reconocible por convención |
| Alternativa sobria (si se quiere texto blanco) | `#075E54` | `#FFFFFF` | 7.67 : 1 ✅ AAA |

**Decisiones clave:**
- **No usar texto blanco sobre `#25D366`**: el contraste es de 1.98 : 1, ilegible para muchas personas.
- El verde es **el único color saturado** de la página: así el ojo va directo al botón. Por eso el dorado nunca se usa como fondo de un botón que compita con él.
- Botón flotante abajo a la derecha, 56–60 px, con `aria-label="Contactar por WhatsApp"`.
- Sobre el hero azul marino, el verde contrasta 7.28 : 1 con el fondo: destaca sin chocar.

---

## 3. Botón de Instagram (canal secundario)

Instagram sirve para **generar confianza** (contenido, casos, divulgación), no para convertir. Por eso tiene menos peso visual que WhatsApp.

| Uso | Estilo |
|---|---|
| Ícono en header / footer | Glifo **blanco** sobre el azul marino (monocromo, como permite la guía de marca de Instagram) |
| Botón "Seguime en Instagram" (sección sobre mí) | Botón **outline** azul marino con el glifo en el **gradiente oficial** |
| Hover del botón | El fondo pasa al gradiente oficial con texto blanco |
| Color sólido de respaldo | `#C13584` (5.11 : 1 con blanco) |

Gradiente oficial: `#FEDA75 → #FA7E1E → #D62976 → #962FBF → #4F5BD5`

**Decisión clave:** el gradiente completo se usa solo en pequeño (glifo) o en hover. Un bloque grande con el gradiente rompería la sobriedad de la marca y le robaría protagonismo a WhatsApp.

---

## 4. Jerarquía de botones

1. **Primario — WhatsApp:** verde `#25D366`, texto `#0B2E1F`. Una sola acción principal por sección.
2. **Secundario — "Ver servicios" / "Conocer más":** outline azul marino (`#1B2A41`) sobre claro, u outline dorado (`#B08D57`) sobre azul marino.
3. **Terciario — Instagram:** outline con glifo en gradiente, o ícono solo.

---

## 5. Accesibilidad (WCAG 2.1)

| Combinación | Contraste | Resultado |
|---|---|---|
| Azul marino sobre marfil | 13.27 : 1 | AAA |
| Grafito sobre marfil | 13.01 : 1 | AAA |
| Gris medio sobre marfil | 6.15 : 1 | AA |
| Dorado `#B08D57` sobre azul marino | 4.67 : 1 | AA |
| Dorado oscuro `#8A6A3B` sobre marfil | 4.59 : 1 | AA |
| Dorado `#B08D57` sobre marfil | 2.84 : 1 | ❌ solo decorativo (líneas, íconos grandes) |
| Texto `#0B2E1F` sobre verde WhatsApp | 7.43 : 1 | AAA |
| Blanco sobre verde WhatsApp | 1.98 : 1 | ❌ no usar para texto |

Los tokens listos para usar están en [`css/tokens.css`](../css/tokens.css) y la vista previa visual en [`paleta.html`](../paleta.html).
