<p align="center"><img src="build/icon.png" width="96" height="96" alt="Cardfall"></p>

[English](README.md) · [Français](README.fr.md) · **Español** · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [Italiano](README.it.md)

<div align="center">

# Cardfall

**Un idler de cartas coleccionables de Steam, tranquilo y seguro, para Windows.**
Inicia sesión con un código QR, deja que tus juegos «jueguen» y mira cómo caen las cartas.

[![CI](https://github.com/blgymtr/cardfall/actions/workflows/ci.yml/badge.svg)](https://github.com/blgymtr/cardfall/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/blgymtr/cardfall)](https://github.com/blgymtr/cardfall/releases/latest)
[![Licencia: MIT](https://img.shields.io/badge/licencia-MIT-green.svg)](LICENSE)

<img src="docs/screenshots/app-dark.png" alt="Ventana principal de Cardfall (datos de demostración)" width="860">

<sub>Las capturas usan datos de demostración integrados.</sub>

</div>

## Por qué existe

Los cromos de Steam solo caen mientras un juego está en ejecución, y un juego suele necesitar un par de horas de partida antes del primer cromo. Reunir cromos de una biblioteca grande significa mantener muchos juegos «en partida» durante mucho tiempo. Una herramienta que hace esto necesita una sesión de Steam, así que la cuestión principal es cómo se inicia y se guarda esa sesión. Cardfall es una versión pequeña y tranquila de la idea: inicia sesión con un código QR en lugar de una contraseña, guarda la clave de sesión en una bóveda cifrada y muestra con claridad qué se está ejecutando y qué ha caído.

## Para qué sirve

- **Jugadores con bibliotecas grandes** que quieren sus cromos sin abrir cada juego a mano.
- **Quien se preocupa por la seguridad de la cuenta:** inicio con QR, bóveda cifrada, bloqueo automático y sin telemetría.
- **A quien le gustan los números:** historial de cromos, gráfico de 14 días, mejores juegos y valor estimado en el Mercado.
- **Equipos que se quedan encendidos:** inicio con Windows, modo bandeja y actualización automática de las insignias.
- **Quien no habla inglés:** la interfaz está disponible en seis idiomas.
- **Desarrolladores** que quieran ver cómo se construye una aplicación Electron reforzada (interfaz aislada, CSP estricta, red en lista de permitidos).

## Capturas de pantalla

![Pantalla de inicio de sesión con QR](docs/screenshots/login.png)

*Inicio con QR: escanea el código con la aplicación de Steam del móvil y aprueba; la contraseña nunca se escribe en Cardfall.*

![Ventana de estadísticas con un gráfico de 14 días](docs/screenshots/stats.png)

*La ventana de estadísticas: cromos caídos, tiempo en ejecución, un gráfico de 14 días y los juegos con más cromos.*

![Ventana de información de un juego](docs/screenshots/gameinfo.png)

*Al hacer clic en un juego se ven sus detalles y puedes ejecutarlo ya u ocultarlo de la cola.*

<sub>Todas las capturas usan los datos de demostración integrados y juegos ficticios.</sub>

## Cómo podría mejorar

Ideas para el futuro, sin promesas ni calendario:

- **Otras plataformas:** la bóveda usa Windows DPAPI y solo se genera un instalador de Windows; usar el llavero del sistema en macOS y Linux abriría la puerta a más versiones.
- **Versiones firmadas:** firmar el instalador eliminaría el aviso de SmartScreen en el primer arranque.
- **Pruebas de interfaz y de extremo a extremo:** las pruebas unitarias cubren la bóveda, el almacenamiento, el motor, las insignias, los precios y las traducciones; la interfaz y el inicio de sesión de Steam se comprueban sobre todo a mano con el modo demo.
- **Exportar estadísticas:** guardar el historial de cromos y las estadísticas como CSV o JSON para tus propios análisis.
- **Notificaciones:** una notificación de escritorio opcional y puramente local cuando cae un cromo.
- **Accesibilidad:** una revisión de la navegación con teclado, las etiquetas para lectores de pantalla y el contraste, ya que hoy la interfaz tiene pocos atributos ARIA.
- **Más idiomas:** las traducciones están en dos archivos, así que añadir un idioma consiste sobre todo en aportar una columna más de texto.

## Descarga

Descarga el instalador de la [última versión](https://github.com/blgymtr/cardfall/releases/latest)
(`Cardfall-Setup-<versión>.exe`, Windows 10/11, 64 bits). El instalador **no está firmado digitalmente**, así que Windows SmartScreen
puede avisar en el primer arranque (Más información → Ejecutar de todas formas). Si quieres, compara la suma SHA-256 indicada en la release.

## Funciones

- **Inicio de sesión con QR.** Tu contraseña de Steam nunca se escribe ni se guarda en Cardfall.
- **Idling inteligente.** Los juegos de menos de 2 horas se ejecutan juntos (hasta 32) y después de uno en uno. También se pueden fijar de 1 a 32 juegos.
- **Los juegos atascados se relegan.** Un juego de más de 2 horas que deja de dar cartas pasa al final de la cola tras el tiempo que elijas.
- **Control total.** Pausar y reanudar, saltar al siguiente juego, ejecutar ahora un juego concreto, ocultar juegos de la cola.
- **Información de juegos siempre al día.** Cada juego muestra su imagen, con una alternativa a la imagen actual de la tienda cuando falta la URL clásica. Haz clic en un juego para ver su descripción, géneros, desarrollador y fecha de lanzamiento. Las imágenes y la información se guardan en caché y se actualizan en segundo plano cada 7 días.
- **Cifras y estadísticas en vivo.** Tiempo en marcha (sesión y total), cartas restantes, tamaño de la cola, cartas caídas, juegos iniciados, juegos con y sin cartas, un gráfico de 14 días, los mejores juegos, las últimas cartas y un valor estimado según el Mercado de Steam (neto de la comisión de Steam).
- **Botón de actualizar** y actualización automática que vuelve a leer tus insignias y cuenta las cartas nuevas.
- **Se lleva bien con Steam.** Si inicias un juego en otro sitio con tu cuenta, Cardfall espera y se reanuda cuando queda libre.
- **Inicio con Windows** (oculto, espera tu frase de contraseña) y **modo bandeja**: al cerrar la ventana durante el idling, sigue funcionando y bloquea la interfaz.
- **Seis idiomas**: English, Deutsch, Türkçe, Italiano, Français, Español. Tema claro y oscuro.
- **Herramientas de datos y privacidad.** Ver la sesión actual, borrar el registro de actividad, eliminar el historial de cartas, vaciar la caché, restablecer estadísticas, cerrar sesión, cerrar sesión por completo (elimina todos los datos de la cuenta) o eliminarlo todo. Al eliminar, los archivos se sobrescriben primero con datos aleatorios.

## Seguridad

| Medida | Detalles |
|---|---|
| Sin contraseña, QR en su lugar | Tu contraseña de Steam nunca entra en la aplicación |
| Caja fuerte cifrada | La clave de renovación de Steam se cifra con AES-256-GCM usando una clave derivada de tu frase de contraseña (scrypt, N=2^17) y envuelta con Windows DPAPI. Las cajas fuertes antiguas se actualizan automáticamente |
| Política de frase de contraseña | Al menos 10 caracteres; se rechazan las frases comunes y triviales |
| Límite de intentos | Retardo creciente desde el 2.º intento fallido; la caja fuerte se elimina tras 10. El contador vive dentro del archivo de la caja fuerte |
| Bloqueo automático | Por inactividad, al bloquear Windows, al suspender, opcionalmente al minimizar y al ocultarse en la bandeja. El idling continúa mientras está bloqueado |
| Las claves salen de la memoria al bloquear | La clave de cifrado se borra al bloquear y se vuelve a derivar al desbloquear |
| Nada se filtra mientras está bloqueado | La interfaz bloqueada no recibe lista de juegos ni datos de la cuenta |
| Datos locales sellados | Los ajustes, estadísticas e historial se cifran con Windows DPAPI |
| Interfaz aislada | `contextIsolation`, sandbox, sin Node, CSP estricta con `connect-src 'none'` y Trusted Types; la interfaz no puede llegar a Internet |
| IPC estrecha y con límite de frecuencia | Solo se aceptan llamadas validadas desde la propia página de la aplicación, como máximo 50 por segundo |
| Lista de red permitida | Solo `steamcommunity.com`, `store.steampowered.com`, `api.steampowered.com` y la CDN de imágenes de Steam por HTTPS, con verificación TLS forzada |
| Electron reforzado | `RunAsNode` y `--inspect` desactivados, carga solo desde asar, comprobación de integridad de asar, sin permisos, sin webviews |
| Bloqueo opcional de captura de pantalla | La ventana puede ocultarse de capturas de pantalla y de compartir pantalla |
| Eliminación permanente | Los archivos se sobrescriben con datos aleatorios antes de eliminarse |
| Cadena de suministro | Dependencias auditadas (0 vulnerabilidades conocidas en producción), Dependabot, compilaciones de release con atestación de procedencia |
| Privado | Sin telemetría, sin anuncios, sin avisos de actualización, sin puertos abiertos |

Lee la [política de seguridad](SECURITY.md) para el modelo de amenazas y cómo informar de un problema.

## Primeros pasos

1. Instala y abre Cardfall.
2. Elige una frase de contraseña. Protege tu sesión de Steam guardada en este equipo.
3. En la aplicación de Steam de tu teléfono abre **Steam Guard**, escanea el código QR que muestra Cardfall y confirma.
4. Cardfall lee tus insignias y empieza el idling. Eso es todo.

<details>
<summary>Más capturas de pantalla</summary>

<img src="docs/screenshots/app-light.png" alt="Tema claro" width="720">
<img src="docs/screenshots/stats.png" alt="Estadísticas" width="720">
<img src="docs/screenshots/gameinfo.png" alt="Información del juego" width="720">
<img src="docs/screenshots/login.png" alt="Inicio de sesión con QR" width="720">
<img src="docs/screenshots/settings.png" alt="Ajustes" width="720">

</details>

## Conviene saber

- Steam no da cartas por un juego antes de unas **2 horas** de tiempo de juego. Por eso los juegos nuevos empiezan a dar cartas más tarde.
- Las cartas caen al azar y las decide Steam. Cardfall mantiene tus juegos «en partida», pero no controla cuándo aparece una carta.
- Si inicias un juego en el mismo PC, Steam pide detener la otra sesión. Cardfall lo detecta y espera.
- Los valores estimados provienen de los anuncios actuales del Mercado de Steam y son solo una guía aproximada. Los precios se obtienen despacio porque el Mercado limita la frecuencia de las peticiones.
- Tus datos están en `%APPDATA%\Cardfall`. **Ajustes → Datos y privacidad** los gestiona y los elimina.
- Sobrescribir antes de eliminar es un esfuerzo razonable: en los SSD, la nivelación de desgaste puede conservar bloques antiguos. La clave de Steam se guarda siempre cifrada de todos modos.

## Aviso

Cardfall es un proyecto de aficionado independiente. No está afiliado, respaldado ni patrocinado por Valve Corporation.
Steam y el logotipo de Steam son marcas comerciales de Valve Corporation. Hacer idling de juegos para recoger cartas coleccionables es una práctica común,
pero usas este software bajo tu propia responsabilidad y eres responsable de cumplir el Acuerdo de suscriptor de Steam.

## Desarrollo

```bash
npm install        # electron's postinstall may need: node node_modules/electron/install.js
npm run demo       # open the UI with fake data, no Steam connection
npm test           # unit tests
npm run dist       # build release/Cardfall-Setup-<version>.exe
```

Estructura del código: `src/main` (caja fuerte, sesión de Steam, motor de idling, seguridad), `src/preload` (puente IPC),
`src/renderer` (interfaz; las traducciones están en `i18n.js` y `i18n-more.js`). Añadir un idioma significa añadir una columna allí;
una prueba comprueba que cada clave exista en todos los idiomas con los mismos marcadores de posición.
Se agradecen issues y pull requests.

## Licencia

[MIT](LICENSE) © 2026 blgymtr
