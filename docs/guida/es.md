# <img src="docs/icon-192.png" alt="" height="44"> Rosarium

[Latine](README.md) · [Italiano](README.it.md) · [English](README.en.md) · [Français](README.fr.md) · **Español** · [Deutsch](README.de.md) · [Napulitano](README.nap.md)

[![Abrir la aplicación](https://img.shields.io/badge/Abrir%20la%20aplicaci%C3%B3n-Rosarium-ad1628)](https://dnafinder.github.io/rosarium/)

## 📖 Presentación

Rosarium es una aplicación web instalable que guía el rezo del Santo Rosario en latín, con el italiano, el inglés, el francés, el español o el alemán al lado. Procede del librito *Ad Jesum per Mariam* de Giuseppe Cardillo y es fiel a la tradición preconciliar: los textos y las indulgencias se reproducen tal como figuran en el librito.

La interfaz está en italiano, inglés, francés, español o alemán. La aplicación funciona en el navegador, se puede añadir a la pantalla de inicio del teléfono y, tras la primera visita, funciona sin conexión.

## ✨ Funciones

- Guía pantalla por pantalla, desde la preparación espiritual hasta las oraciones finales.
- Rosario en pantalla que ilumina la cuenta de la oración en curso. Las cuentas mayores son capullos de rosa; las cinco decenas llevan los colores del Rosario misionero de Fulton Sheen (1951): verde, rojo, blanco, azul y amarillo.
- Misterios, antífona final y añadidos marianos elegidos según la fecha.
- Calendario litúrgico de 2026 a 2060 (*Divino Afflatu*, 1954), con fiesta, rango, color y conmemoraciones. La franja superior toma el color del día.
- Librito completo, consultable por capítulos.
- Se reanuda donde se dejó o se empieza de nuevo.
- Latín con italiano, inglés, francés, español o alemán al lado, solo latín o solo la traducción; cuatro tamaños de letra; tema claro y nocturno.
- Las partes facultativas se pueden omitir.
- Una página con las quince promesas del Rosario y las de Fátima, los primeros sábados y Pompeya, con las fuentes.
- Contador de indulgencias, según el *Enchiridion Indulgentiarum* de 1952 (véase abajo).
- La pantalla permanece encendida durante el rezo, si el navegador lo permite.

## 🧭 Reglas de selección

**Misterios**

| Día | Misterios |
| --- | --- |
| Lunes, jueves | Gozosos |
| Martes, viernes | Dolorosos |
| Miércoles, sábado | Gloriosos |
| Domingo, en Adviento y desde Navidad hasta Septuagésima | Gozosos |
| Domingo, desde Septuagésima hasta Pascua | Dolorosos |
| Domingo, resto del año | Gloriosos |
| Jueves, Viernes y Sábado Santo | Dolorosos |

**Antífona mariana final**

| Periodo | Bloque |
| --- | --- |
| Desde la víspera del I domingo de Adviento hasta el 24 de diciembre | Adviento |
| Del 25 de diciembre al 1 de febrero | Navidad |
| Del 2 de febrero al Miércoles Santo | Purificación |
| Triduo Sacro | Ninguna |
| Desde el domingo de Pascua, durante 55 días | Tiempo pascual |
| Resto del año | Después de Pentecostés |

**Fiestas marianas.** Las oraciones para las fiestas de la Santísima Virgen se añaden los días que el calendario señala como marianos (excepto el oficio de Santa María en sábado) y siempre el 8 de mayo (Nuestra Señora de Pompeya).

## 🎛️ Opciones e indulgencias

**Opciones.** En la pantalla inicial toque *Opzioni*.

- Idioma junto al latín; latín y traducción, solo latín o solo traducción; cuatro tamaños de texto; tema (como el teléfono, claro, noche).
- Partes facultativas, para dejar o quitar: preparación espiritual, oraciones introductorias, Letanías lauretanas, letanía dominicana, «O gloriosa Domina» con las nueve Ave, preces finales, oraciones por las almas del Purgatorio, Anima Christi y cinco Llagas, oración por el Sumo Pontífice, Pange lingua y Alabanzas divinas. El Rosario, el Magníficat, la antífona del día y la señal de la cruz están siempre.
- Bonos para las indulgencias: en público, después de la santa Comunión, ante el Santísimo Sacramento. Márquelos solo si valen para el rezo que va a hacer; se desmarcan solos al terminar.

**Contador de indulgencias.** Sigue el *Enchiridion Indulgentiarum* de 1952, como el librito. Aparece en la pantalla inicial después del primer rezo terminado; al tocarlo se abre la página con el total y el botón para ponerlo a cero.

- Cuenta una vez cada vez que se llega al final del Rosario, desde el principio hasta la señal de la cruz final. Las partes facultativas no entran en la cuenta; si se para a mitad, no se cuenta nada.
- Para cada oración toma la concesión base, más los bonos ligados a la fecha (mayo, octubre, noviembre, fiesta de los Santos Ángeles Custodios) o a las marcas.
- Solo se cuenta una indulgencia plenaria al día (can. 928 del Código de 1917). La plenaria concedida a las oraciones «repetidas cada día durante un mes entero» (para el Rosario, el n.º 395) se concede el último día del mes, si el Rosario se rezó entero cada día.
- Las condiciones habituales (confesión sacramental, santa Comunión, oración por las intenciones del Sumo Pontífice) quedan a cargo del fiel: el contador se fía de usted. Los datos se quedan en el dispositivo.

## 📲 Instalación

1. Abra <https://dnafinder.github.io/rosarium/> en el teléfono.
2. En el menú del navegador elija *Añadir a pantalla de inicio* o *Instalar aplicación*.

Después de una actualización, cierre y vuelva a abrir la aplicación. Dos veces, si aún aparece la versión anterior.

## ⚙️ Requisitos

**Para usar la aplicación** basta un navegador reciente: sin cuenta y sin código en el servidor. Los ajustes y el punto de reanudación quedan en el dispositivo.

**Para regenerar los datos** (opcional):

- Python 3 con `python-docx`, `lxml` y `Pillow`;
- el archivo DOCX original del librito, que no está en este repositorio.

## 🚀 Uso

En la pantalla inicial toque *Inizia il Rosario* y después *Avanti*; durante la decena cada toque cuenta un *Ave*. *Calendario* abre cualquier día entre 2026 y 2060.

Para probar la aplicación en local:

```bash
python3 -m http.server -d docs 8000
```

<http://localhost:8000/>

Para volver a extraer textos e imágenes del DOCX:

```bash
python3 strumenti/estrai.py path/to/Ad_Jesum_per_Mariam.docx
```

Para regenerar el calendario:

1. En GitHub, *Actions* → *Calendario liturgico* → *Run workflow*, eligiendo los años.
2. `python3 strumenti/converti.py`
3. Copie `calendario/*.json` en `docs/cal/`.

La aplicación guarda en caché los años 2026–2060. Otro intervalo exige modificar también `docs/sw.js` y `docs/app.js`.

**Estructura del repositorio**

| Ruta | Contenido |
| --- | --- |
| `docs/` | La aplicación publicada (GitHub Pages) |
| `calendario/` | Calendario generado, en bruto y en JSON |
| `strumenti/` | Extracción de textos y conversión del calendario |
| `.github/workflows/` | Generación del calendario, lanzada a mano |

## 📝 Notas

- El calendario es el universal, sin propios locales ni dominicos. Se ha comprobado por muestreo, no cotejado línea por línea con un *Ordo* impreso. Los nombres de las fiestas están en latín.
- Incluye la fiesta de María Reina, instituida en octubre de 1954.
- Antes de cada publicación hay que ejecutar `strumenti/guida.sh` (copia los README en `docs/guida/`, de donde la app los lee para la página *Léame*) y `strumenti/stampa.sh` (sube la versión en `docs/versione.js`); si no, los teléfonos conservan los archivos antiguos.
- El índice del librito impreso no aparece en la aplicación.

## 📚 Cita

Cardillo, G. (2026). *Rosarium: Ad Jesum per Mariam* [Aplicación web]. GitHub. <https://github.com/dnafinder/rosarium>

## 👤 Autor

**Giuseppe Cardillo**  
GitHub: [dnafinder](https://github.com/dnafinder)

## ⚖️ Licencia

El código de la aplicación y el material original de Giuseppe Cardillo (ordenación y maquetación del librito, traducciones de Efesios y del Salmo 90, fotografías) se distribuyen bajo la licencia [Creative Commons Atribución - No Comercial - Sin Derivadas 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) (CC BY-NC-ND 4.0). Cualquiera puede usarlos y compartirlos, a condición de:

- citar a **Giuseppe Cardillo**, con un enlace a este repositorio;
- no darles un uso comercial;
- no distribuir versiones modificadas.

Quedan fuera de esta licencia:

- **Calendario:** generado con [Divinum Officium](https://github.com/DivinumOfficium/divinum-officium), MIT ([copia incluida](calendario/LICENSE-DivinumOfficium)).
- **Textos inglés, francés, español y alemán:** tomados de [Divinum Officium](https://github.com/DivinumOfficium/divinum-officium) (MIT) cuando figuraban allí; el inglés también de *The Raccolta* (1910) y de la versión Douay-Rheims; el resto lo ha traducido Claude (inteligencia artificial) y está pendiente de revisión. La procedencia de cada texto se indica en los archivos de [strumenti/lingue](strumenti/lingue).
- **Textos e imágenes de terceros:** las fuentes, autores y licencias figuran en el librito, capítulos *Fonti* y *Crediti e licenze*. Las obras de dominio público siguen siéndolo; las imágenes con licencia Creative Commons (CC BY-SA 4.0, CC BY-SA 3.0 AT, CC BY 2.5) conservan sus propias condiciones.

---

*Ad majorem Dei gloriam.*
