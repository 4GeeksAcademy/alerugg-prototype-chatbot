# SPEC — Prototipo de interfaz de chat con IA

## 1. Contexto

Una pequeña consultora digital ha sido contratada por un cliente que quiere explorar interfaces con IA para uso interno. Antes de comprometerse con un producto completo, el tech lead del equipo ha solicitado construir un prototipo de interfaz de chat que se comunique con un modelo de lenguaje real mediante una API externa.

El objetivo no es únicamente conseguir que el modelo responda. También se quiere que los datos de la conversación sean visibles y medibles: cuántos tokens se consumen, cómo se acumula el uso durante una sesión y qué otras métricas proporciona el modelo. Esta visibilidad es importante para comprender el comportamiento y el consumo de una integración de IA desde el principio.

## 2. Objetivo del prototipo

Desarrollar una aplicación web sencilla de chat que permita conversar con un modelo de lenguaje real a través de Groq y visualizar el uso de tokens y otras métricas durante la sesión.

Este trabajo es un prototipo, no un producto completo. Se priorizan las funciones necesarias para demostrar la conversación, la medición del uso y la persistencia local.

## 3. Referencia de interfaz

La carpeta `project-reference/` contiene el proyecto exportado desde v0.dev. Se utilizará como referencia visual y funcional para integrar el diseño y los componentes del chat en el proyecto Next.js original.

La referencia incluye estos componentes principales:

- `Chat.jsx`: componente principal y gestión del estado del chat.
- `ChatHeader.jsx`: cabecera y acción para borrar la conversación.
- `ChatInput.jsx`: campo de entrada y envío de mensajes.
- `ChatMessages.jsx`: presentación del historial y estado de carga.
- `MetricsPanel.jsx`: visualización de las métricas.

La carpeta de referencia no sustituye al proyecto original. La implementación final debe conservar y utilizar el backend de Groq que ya existe en el proyecto original.

## 4. Requisitos funcionales

### RF-01. Interfaz de chat

- Mostrar el historial de mensajes.
- Diferenciar visualmente los mensajes del usuario y del asistente.
- Permitir escribir y enviar mensajes.
- Mostrar un indicador como «La IA está pensando...» mientras se espera la respuesta.
- Incluir una acción «Borrar conversación».

### RF-02. Conversación con el modelo

- Enviar los mensajes a través del endpoint interno `POST /api/chat`.
- En cada petición, enviar el historial completo de la conversación, no solo el último mensaje.
- Mostrar en el chat la respuesta recibida del modelo.
- Mantener el orden y los roles de los mensajes.

### RF-03. Comunicación y errores

- Utilizar `fetch` nativo con `async/await`.
- No utilizar Axios ni el SDK de Groq.
- Mostrar un mensaje comprensible si la petición falla o la API devuelve un estado HTTP no exitoso.
- Controlar el estado de carga para evitar envíos simultáneos.

### RF-04. Métricas de uso

Después de cada respuesta correcta, leer el objeto `usage` devuelto por Groq y acumular:

- Tokens de prompt (entrada).
- Tokens de completion (salida).
- Total de tokens consumidos.

Mostrar también al menos una métrica adicional proporcionada por la respuesta, como el nombre del modelo utilizado. Las métricas deben acumularse durante la sesión y reiniciarse al borrar la conversación.

### RF-05. Persistencia

- Utilizar `useEffect` para recuperar el historial desde `localStorage` al cargar la aplicación.
- Guardar el historial después de cada actualización.
- Persistir también las métricas acumuladas para conservarlas al recargar la página.
- Al borrar la conversación, limpiar los mensajes, las métricas y los datos correspondientes de `localStorage`.

## 5. Requisitos técnicos y seguridad

- Utilizar Next.js con App Router y React.
- Utilizar `useState` para gestionar mensajes, entrada, carga, errores y métricas.
- El navegador debe llamar a `/api/chat`; no debe llamar directamente a Groq.
- La API Key debe permanecer en el servidor, en el archivo `.env`, mediante `GROQ_API_KEY`.
- No exponer la clave en el frontend ni utilizar una variable `NEXT_PUBLIC_`.
- La llamada desde el servidor a Groq debe utilizar `fetch` nativo y las cabeceras `Authorization: Bearer ...` y `Content-Type: application/json`.
- Mantener el backend existente del proyecto original y adaptar el frontend a su contrato de respuesta.
- El modelo provisional que ya se probó en el backend es `qwen/qwen3.8-27b`. El modelo mostrado en la interfaz debe corresponder al que devuelva realmente la API.

## 6. Criterios de aceptación

El prototipo se considera completado cuando:

- [x] El usuario puede enviar mensajes y recibir respuestas de un modelo real a través de Groq.
- [x] Cada petición incluye el historial completo de la conversación.
- [x] La interfaz diferencia los mensajes del usuario y del asistente.
- [x] Se muestra un indicador de carga durante la respuesta.
- [x] Los errores de la API se muestran de forma comprensible.
- [x] Se acumulan y muestran los tokens de entrada, salida y totales.
- [x] Se muestra al menos una métrica adicional, como el modelo utilizado.
- [x] El historial y las métricas se conservan al recargar la página.
- [x] «Borrar conversación» limpia el historial y las métricas, tanto en pantalla como en `localStorage`.
- [x] La API Key permanece protegida en el servidor.
- [x] La aplicación funciona en el proyecto Next.js original.

## 7. Alcance y limitaciones

Este prototipo demuestra una conversación con un modelo real y la visibilidad del consumo de tokens durante una sesión. No requiere autenticación, base de datos, historial de múltiples conversaciones, subida de archivos ni funcionalidades propias de un producto final.

La carpeta `project-reference/` es únicamente la referencia de v0.dev. La conexión real con Groq debe validarse en el proyecto original utilizando su endpoint `/api/chat`; una vista previa o una respuesta simulada no demuestra por sí sola que la integración real funcione.