TrueFit - Aplicación móvil
Aplicación móvil de TrueFit, que resuelve mitos y dudas sobre nutrición, entrenamiento y suplementación apoyándose en estudios científicos. Proyecto de fin de ciclo (DAM).
React Native con Expo y Expo Router.
TypeScript.
El servidor que usa esta aplicación está en otro repositorio: https://github.com/JorgeLF10/TFG_DAM.

¿Qué hace?

Lista mitos con su veredicto (verdadero, falso o a medias), el nivel de evidencia y los estudios que los apoyan o contradicen, con enlace al artículo original.
Permite buscar mitos, filtrarlos por categoría y consultar ejercicios por grupo muscular.
El usuario puede registrarse, iniciar sesión y guardar sus mitos favoritos.

Pantallas

Bienvenida, Login, Registro, y cinco pestañas: Inicio, Buscar, Ejercicios, Guardados y Perfil. Desde las listas se accede al detalle del mito o del ejercicio.

Requisitos

Node.js 18 o superior y npm
Un móvil con Expo Go, o un emulador de Android
El servidor en marcha (local o desplegado)
Puesta en marcha
Instalar dependencias:
```bash
   npm install
   ```
Indicar la URL de la API en la configuración de la aplicación: la del servidor local (por ejemplo `http://IP_DE_TU_PC:8089/api`) o la del servidor desplegado.
Arrancar:
```bash
   npx expo start
   ```
Abrir la aplicación con Expo Go escaneando el código QR. Si se usa el servidor local, el móvil y el ordenador deben estar en la misma red.
Generar el APK
```bash
npx eas build --platform android --profile preview
```
Autor

Jorge León Flores - Proyecto Intermodular, Desarrollo de Aplicaciones Multiplataforma.
