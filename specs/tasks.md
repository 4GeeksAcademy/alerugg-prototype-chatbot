tasks.md
Tareas de implementación
Lista de tareas para construir el prototipo de chat con IA. La carpeta project-reference/ se utilizará como referencia visual y funcional. El proyecto original seguirá siendo la base de la aplicación.
1. Preparación del proyecto
- [x] Revisar la estructura y configuración del proyecto original.
- [x] Revisar los componentes de project-reference/ para identificar los elementos de interfaz que se van a adaptar.
- [x] Comparar las dependencias del proyecto original con las necesarias para la interfaz.
- [x] Mantener la configuración y las dependencias existentes siempre que sea posible.
2. Interfaz del chat
- [x] Adaptar la estructura visual del chat tomando project-reference/ como referencia.
- [x] Crear o adaptar el área donde se muestran los mensajes.
- [x] Crear o adaptar el campo de texto y el botón para enviar mensajes.
- [x] Mostrar los mensajes del usuario y las respuestas del asistente de forma diferenciada.
- [x] Permitir enviar un mensaje con el botón y, si corresponde, con la tecla Enter.
- [x] Mantener la interfaz usable en pantallas pequeñas.
3. Conexión con Groq
- [x] Comprobar que la variable GROQ_API_KEY está configurada en .env.local.
- [x] Confirmar que .env.local está excluido del control de versiones.
- [x] Crear o adaptar la ruta de servidor app/api/chat/route.js. — Ya existía y funciona
- [x] Enviar desde el servidor la petición a Groq mediante fetch nativo. — Ya implementado
- [x] Utilizar el modelo configurado para el prototipo: qwen/qwen3.8-27b. — Ya configurado
- [x] Recibir y devolver al frontend el mensaje generado, el modelo y los datos de uso. — Ya implementado
- [x] Mantener la clave de API únicamente en el servidor. — Ya protegida
4. Envío y recepción de mensajes
- [x] Mantener el historial de mensajes de la conversación en el estado de React.
- [x] Enviar el historial necesario a /api/chat mediante fetch.
- [x] Utilizar async/await para gestionar la petición.
- [x] Mostrar un estado de carga mientras se espera la respuesta.
- [x] Evitar envíos repetidos mientras una petición está en curso.
- [x] Mostrar un mensaje comprensible si ocurre un error.
- [x] Añadir la respuesta del asistente al historial cuando la petición termine correctamente.
5. Métricas de uso
- [x] Leer los datos de uso devueltos por Groq.
- [x] Mostrar los tokens de entrada (prompt_tokens).
- [x] Mostrar los tokens de salida (completion_tokens).
- [x] Mostrar el total de tokens (total_tokens).
- [x] Acumular los tokens utilizados durante la sesión.
- [x] Mostrar el modelo utilizado y el número de mensajes de la conversación.
- [x] Actualizar las métricas después de cada respuesta válida.
- [x] Tratar los datos de uso como no disponibles si la API no los devuelve.
6. Persistencia y controles
- [x] Guardar el historial de conversación en localStorage.
- [x] Restaurar la conversación al volver a cargar la aplicación.
- [x] Guardar y restaurar las métricas acumuladas junto con la conversación.
- [x] Añadir una acción para borrar la conversación.
- [x] Al borrar la conversación, reiniciar también las métricas acumuladas.
- [x] Evitar acceder a localStorage antes de que la aplicación se haya cargado en el navegador.
7. Verificación
- [x] Comprobar que se puede enviar un mensaje y recibir una respuesta real de Groq. — Verificado mediante curl directo y contra /api/chat
- [x] Comprobar que el historial muestra los mensajes en el orden correcto. — Verificado por revisión de código: se envía historial completo, se renderiza en orden de array
- [x] Comprobar que las métricas se actualizan y acumulan correctamente. — Verificado por revisión de código: addResponseUsage acumula prompt/completion/total
- [x] Comprobar que la conversación y las métricas se restauran al recargar la página. — Verificado por revisión de código: useEffect con hydrated guarda/restaura localStorage
- [x] Comprobar que la acción de borrar reinicia el chat y las métricas. — Verificado por revisión de código: handleClear vacía todo y elimina localStorage
- [x] Comprobar el comportamiento durante la carga y ante errores de la API. — Verificado: loadingRef bloquea envíos, errores HTTP se muestran en español, error de red también
- [x] Comprobar que la interfaz se adapta a distintos tamaños de pantalla. — Verificado por revisión de CSS: 3 breakpoints, oculta sidebar/métricas según tamaño
Criterio de finalización
- [x] El usuario puede mantener una conversación con un modelo real de Groq desde la interfaz.
- [x] La aplicación muestra y acumula las métricas de tokens de la conversación.
- [x] El historial y las métricas se conservan al recargar la página.
- [x] La clave de Groq permanece protegida en el servidor.
- [x] El prototipo cumple los requisitos básicos definidos en spec.md.