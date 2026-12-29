# Bichigym fuera de Claude

App web instalable. Funciona de dos formas:

- **Invitado:** sin registrarse. Todo se guarda solo en el navegador de ese dispositivo.
- **Con cuenta de Google:** los datos se guardan en tu Firebase y se sincronizan entre dispositivos. También activa las visitas a terrarios.

Si no rellenas `firebase-config.js`, la app funciona solo como invitado.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | La estructura de la página (solo HTML) |
| `css/` | Estilos por zonas: `base` (colores y variables), `cuenta`, `cabecera`, `terrario`, `ayuda`, `panel`, `hojas`, `responsive` |
| `js/datos/` | Datos fijos: especies, ejercicios, explicación de cada ejercicio (`descripciones.js`), variaciones y músculos |
| `js/nucleo/` | Lógica sin pantalla: progreso y metas, guardado, perfil y calorías, recomendador |
| `js/dibujo/` | Dibujo en canvas: bichos, ficha animada y escenario |
| `js/terrario/` | Terrarios, decoraciones, animación del terrario y comida |
| `js/ui/` | Interfaz: pestañas, hojas, captura, tienda, decorar, compartir y ayuda |
| `js/util.js`, `js/puente.js`, `js/arranque.js` | Utilidades comunes, puente con Firebase y arranque de la app |
| `firebase-config.js` | Tu configuración de Firebase (la única que tienes que editar) |
| `nube.js` | Inicio de sesión, sincronización y modo invitado |
| `vendor/firebase.js` | Firebase 13.5.1 empaquetado (solo lo necesario) |
| `firestore.rules` | Reglas de seguridad para pegar en Firebase |
| `manifest.webmanifest`, `sw.js`, `icons/` | Para instalarla en el móvil y que funcione sin conexión |
| `.gitignore` | Evita subir a GitHub archivos del sistema, del editor o secretos |

## 1. Firebase (unos 10 minutos)

1. Entra en https://console.firebase.google.com y crea un proyecto (Google Analytics no hace falta).
2. **Añade una app web** (icono `</>`). Copia el bloque `firebaseConfig` que te da y pégalo en `firebase-config.js`, sustituyendo `null`.
3. **Authentication › Sign-in method:** activa **Google**.
4. **Firestore Database:** créala en modo producción y en una región de Europa.
5. **Firestore › Reglas:** borra lo que haya, pega el contenido de `firestore.rules` y pulsa **Publicar**.
6. Cuando tengas la web publicada (paso 2), vuelve a **Authentication › Settings › Authorized domains** y añade tu dominio, por ejemplo `tuusuario.github.io`.

La configuración de `firebase-config.js` no es secreta: está pensada para ir dentro de la web. Lo que protege tus datos son las reglas: cada persona solo puede leer y cambiar sus propios datos, y los terrarios compartidos solo los ven quienes han entrado con su cuenta.

## 2. Publicar en GitHub Pages

1. Crea un repositorio en GitHub (en el plan gratuito tiene que ser público; tus datos no van ahí, solo la app).
2. **Add file › Upload files:** sube todos los archivos y las carpetas `css`, `js`, `vendor` e `icons`, manteniendo la estructura. El `.gitignore` empieza por punto y algunos sistemas lo ocultan: si no lo ves, actívalo en «mostrar archivos ocultos» o créalo en GitHub con **Add file › Create new file** y pega su contenido.
3. **Settings › Pages:** en *Source* elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`, y guarda.
4. En un par de minutos estará en `https://tuusuario.github.io/nombre-del-repo/`.
5. Añade `tuusuario.github.io` a los dominios autorizados de Firebase (paso 1.6).

## 3. Instalar en el móvil

- **iPhone (Safari):** abre la web › botón Compartir › **Añadir a pantalla de inicio**. Recomendable: si solo la usas desde Safari como invitado, Safari puede borrar los datos de una web que no visitas en unos días.
- **Android (Chrome):** menú ⋮ › **Instalar app** (o «Añadir a pantalla de inicio»).

## Cómo funciona la cuenta

- La primera vez sale un aviso para **entrar con Google** o **usar como invitado**. El botón de arriba a la derecha cambia entre ambos.
- Si entras con Google y tu cuenta está vacía, los datos que tenías como invitado se suben a tu cuenta. Si la cuenta ya tenía datos, se usan los de la cuenta.
- **Cerrar sesión** borra la copia de ese dispositivo (tus datos siguen en tu cuenta).
- Sin conexión sigue funcionando y sincroniza al volver.

## Al actualizar la app

Cuando cambies cualquier archivo, sube el número de versión al principio de `sw.js` (`bichigym-v6` › `bichigym-v7`) para que los móviles descarguen la nueva versión.

Los archivos de `js/` no son módulos: se cargan en orden con `<script>` al final de `index.html` y comparten variables globales. Si añades uno nuevo, ponlo en `index.html` en el orden correcto (después de lo que usa al cargar) y añádelo también a las listas `CSS`/`JS` de `sw.js`.
