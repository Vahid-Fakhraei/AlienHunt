# AlienHunt — Actualización de autenticación y recuperación (notas históricas de desarrollo)

> Documentación histórica del parche de desarrollo local, anterior al despliegue en Azure. Para la versión actual conectada a la nube, consulta la [presentación del proyecto](README.md) y la [arquitectura](docs/ARCHITECTURE.md).

Este parche **no constituía un proyecto Android completo**. Contenía únicamente los archivos que debían añadirse o sustituirse, a partir del código fuente facilitado. El escenario, el mapa y la lógica del juego no se modificaron. El ZIP excluía intencionadamente `backend/.env`, `backend/data/` y `backend/node_modules/`.

## Antes de aplicar el parche original

1. Crea una copia de seguridad del proyecto AlienHunt o un commit de Git.
2. Cierra la aplicación y detén el backend con Ctrl+C.
3. **No elimines el archivo .env existente, data/verification.db ni los archivos de los compañeros.**
4. Integra el directorio backend del parche en el existente, sustituyendo archivos individuales sin borrar todo el directorio.
5. Integra el directorio app sin modificar archivos del juego ajenos al parche.
6. El manifiesto y tres layouts se basaban en la versión anterior facilitada. Integra manualmente los cambios si otros miembros del equipo los han modificado.

## Configuración local del backend

La configuración histórica del archivo .env utilizaba los siguientes valores de ejemplo:

```dotenv
NODE_ENV=development
PORT=3000
VERIFICATION_BASE_URL=http://localhost:3000
BREVO_API_KEY=your-own-secret
BREVO_SENDER_EMAIL=your-verified-sender
OTP_HMAC_KEY=64-random-hex-characters
```

Genera una clave HMAC aleatoria. Para producción, utiliza HTTPS y una gestión centralizada de cuentas. Revoca y sustituye cualquier clave del servicio de correo compartida anteriormente en un archivo de desarrollo. No publiques secretos reales.

## Ejecución local del backend — PowerShell

Desde AlienHunt/backend:

```powershell
npm.cmd install
node --check server.js
node --check src/routes/verificationRoutes.js
node tests/authService.test.js
node --env-file=.env server.js
```

La salida esperada de la prueba comienza por PASS:. Esta prueba no envía correos reales. Mantén el proceso del servidor en ejecución. Son comandos históricos; comprueba que la prueba indicada existe en tu copia del repositorio.

## Emulador Android (configuración histórica)

Sincroniza y compila el proyecto en Android Studio. El AuthApi.java original utilizaba http://10.0.2.2:3000 para el emulador del mismo ordenador. Abre los enlaces de correo con localhost en el navegador de Windows. El manifiesto de depuración permitía HTTP únicamente en compilaciones debug. Los dispositivos físicos requieren un backend HTTPS accesible y una URL base adecuada. La versión actual conectada a Azure sustituye esta dirección local.

## Lista de comprobaciones manuales

1. Regístrate con tu correo real y una contraseña de al menos ocho caracteres.
2. Recibe el correo de Brevo, abre el enlace y confirma explícitamente la verificación.
3. Inicia sesión con las mismas credenciales. Android comprueba requestId y clientSecret, activa la cuenta local y abre TerminosActivity.
4. Solicita la recuperación de contraseña con un correo verificado. El código de seis dígitos debe recibirse por correo, no mostrarse en un toast.
5. Introduce el código, guarda una contraseña nueva e inicia sesión con ella.
6. Deben rechazarse los códigos incorrectos, los intentos agotados (cinco), los códigos caducados y los permisos ya consumidos.
7. Más de tres solicitudes de correo por hora para una misma dirección, o una repetición dentro de 60 segundos, deben generar una respuesta HTTP 429.

Esta lista describe las pruebas previstas; no certifica que todas hayan sido superadas.

## Limitaciones de la arquitectura

- La copia de seguridad automática de Android está desactivada mediante android:allowBackup=false.
- Las cuentas y los hashes de contraseñas se almacenan en SQLite en el dispositivo. No se admite la recuperación desde otro dispositivo, la sincronización de cuentas ni la autenticación multijugador real.
- requestId por sí solo no permite activar una cuenta: la consulta del estado requiere clientSecret.
- La contraseña nueva no se envía al backend. Un permiso de un solo uso autoriza la actualización de SQLite local.
- La manipulación del cliente o de su base de datos puede eludir el inicio de sesión local. En producción, el servidor debe gestionar las cuentas, contraseñas y sesiones.
- Si se consume el permiso pero falla la actualización local, debe solicitarse un nuevo OTP.
- La versión v2 de la base de datos Android elimina deliberadamente las cuentas v1, incluidos los usuarios de ejemplo y las contraseñas en texto plano. Guarda los datos necesarios antes de actualizar.
- El parche solo internacionalizó las pantallas de inicio de sesión, registro y recuperación. Las restantes pantallas requieren una adaptación independiente.
- El idioma depende de la configuración regional del sistema o aplicación; no se implementó un selector en Ajustes.
- El parche original se diseñó para desarrollo, no como API pública de producción. La demostración posterior en Azure no elimina estas limitaciones.

## Estructura del código

| Archivo | Responsabilidad |
|---|---|
| backend/src/routes/verificationRoutes.js | Confirmación del enlace, solicitudes de registro, estado, OTP y consumo del permiso |
| backend/src/services/otpService.js | HMAC, OTP de cinco minutos, cinco intentos y permiso de un solo uso de diez minutos |
| backend/src/services/emailVerificationService.js | Token de 24 horas y secreto privado de consulta |
| backend/src/services/rateLimitService.js | Limitación de solicitudes de correo |
| backend/src/templates/renderResetEmail.js | Correo multilingüe de recuperación |
| app/src/main/java/com/example/alienhunt/AuthApi.java | Comunicación de red en segundo plano |
| app/src/main/java/database/DBHelper.java | SQLite v2 y eliminación de usuarios de ejemplo |
| app/src/main/java/database/UserManager.java | Hash de contraseña, verificación de cuenta y actualización de contraseña |

**Nunca subas a GitHub archivos .env, credenciales ni datos sensibles.**

[English](DEVELOPMENT_EN.md) · [Presentación del proyecto](README.md)
