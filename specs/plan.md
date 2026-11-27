Plan de implementación
1. Objetivo
Implementar un prototipo de chat con IA para uso interno que se comunique con un modelo real mediante la API de Groq y permita consultar el uso de tokens y otras métricas de la conversación.

La carpeta project-reference/ se utilizará como referencia visual y funcional. El proyecto original seguirá siendo la base de la implementación.
2. Enfoque
- Mantener la estructura, configuración y dependencias del proyecto original siempre que sea posible.
- Revisar los componentes de project-reference/ y adaptar únicamente los que sean necesarios.
- Reutilizar la API Route de Groq que ya funciona en el proyecto original.
- Realizar las peticiones desde el frontend a la ruta interna /api/chat.
- Mantener la clave GROQ_API_KEY exclusivamente en el servidor.
3. Fases de trabajo
Fase 1. Revisar el proyecto
- Comprobar la estructura y configuración del proyecto original.
- Revisar los componentes de referencia en project-reference/.
- Identificar qué componentes y estilos se pueden adaptar sin sustituir la configuración original.
Resultado esperado: tener claro qué archivos se deben crear o modificar.
Fase 2. Adaptar la interfaz
- Implementar la estructura visual del chat tomando como referencia project-reference/.
- Crear o adaptar los componentes necesarios para el encabezado, los mensajes, el campo de entrada y el panel de métricas.
- Comprobar que la interfaz se adapta a distintos tamaños de pantalla.
Resultado esperado: interfaz de chat funcional a nivel visual.
Fase 3. Conectar el chat con Groq
- Utilizar la ruta existente /api/chat para comunicarse con Groq.
- Enviar el historial de mensajes mediante fetch.
- Mostrar la respuesta del modelo en la conversación.
- Añadir estados de carga y tratamiento de errores.
- Mantener la clave de API en el servidor, sin enviarla al navegador.
Resultado esperado: el usuario puede enviar mensajes y recibir respuestas reales del modelo.
Fase 4. Mostrar y acumular métricas
- Leer los datos de uso (usage) devueltos por la API.
- Mostrar los tokens de entrada, los tokens de salida y el total de tokens.
- Acumular el consumo durante la sesión de conversación.
- Mostrar el modelo utilizado y el número de mensajes cuando esos datos estén disponibles.
Resultado esperado: el panel de métricas refleja el uso acumulado de la conversación.
Fase 5. Persistencia y controles
- Guardar el historial y las métricas de la conversación en localStorage.
- Restaurar los datos al volver a abrir o actualizar la página.
- Permitir borrar la conversación y reiniciar sus métricas.
Resultado esperado: la conversación se conserva en el navegador y puede reiniciarse.
Fase 6. Pruebas y revisión
- Comprobar el envío de mensajes y la recepción de respuestas reales.
- Verificar los estados de carga y los mensajes de error.
- Comprobar que las métricas se muestran y acumulan correctamente.
- Verificar que la persistencia y el borrado funcionan.
- Revisar el comportamiento responsive y la consola del navegador.
Resultado esperado: prototipo funcional y revisado de acuerdo con los criterios de aceptación del spec.md.
4. Fuera del alcance
Este trabajo se limita a un prototipo. No incluye autenticación, gestión de usuarios, almacenamiento de conversaciones en una base de datos, múltiples conversaciones independientes ni despliegue como producto final.
5. Orden de implementación
Seguir las fases en el orden indicado. Antes de modificar archivos, comprobar cómo encajan con la estructura del proyecto original y evitar reemplazar configuraciones o dependencias sin necesidad.