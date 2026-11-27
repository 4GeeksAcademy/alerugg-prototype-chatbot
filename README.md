# Prototipo de Chatbot con IA

Prototipo de una interfaz de chat con inteligencia artificial, desarrollado para explorar cómo un chatbot de uso interno puede comunicarse con un modelo de lenguaje real mediante una API externa y medir el consumo de tokens durante las conversaciones.

## Características

- Conversaciones en tiempo real mediante la API de Groq.
- Envío del historial de conversación al modelo de lenguaje.
- Diferenciación entre mensajes del usuario y del asistente.
- Indicador de carga mientras se genera una respuesta.
- Gestión y visualización de errores de la API.
- Métricas de consumo de tokens:
  - Tokens de entrada (*prompt tokens*).
  - Tokens de salida (*completion tokens*).
  - Total de tokens utilizados.
- Acumulación del consumo de tokens durante una sesión.
- Persistencia de conversaciones y métricas mediante `localStorage`.
- Interfaz adaptable a diferentes tamaños de pantalla.

## Tecnologías utilizadas

- **Next.js:** framework para el desarrollo de la aplicación.
- **React:** biblioteca para construir la interfaz de usuario.
- **JavaScript:** lenguaje utilizado en la lógica de la aplicación.
- **CSS:** estilos y diseño adaptable.
- **Groq API:** comunicación con el modelo de lenguaje.
- **Lucide React:** biblioteca de iconos.

## Instalación y configuración

### 1. Instalar las dependencias

Desde la terminal, ejecuta:

```bash
npm install
```

### 2. Configurar la clave de la API

Crea un archivo `.env` en la raíz del proyecto y añade tu clave de Groq:

```env
GROQ_API_KEY=tu_clave_de_groq
```

**Importante:** no compartas tu clave de API ni la incluyas en el código del frontend o en los commits de Git. El archivo `.env` debe permanecer excluido del repositorio.

### 3. Iniciar el servidor de desarrollo

Ejecuta:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para acceder a la aplicación.

## Estructura del proyecto

```text
app/
  api/
    chat/
      route.js
  layout.tsx
  page.tsx
  globals.css

components/
  chat/
    Chat.jsx
    ChatHeader.jsx
    ChatInput.jsx
    ChatMessages.jsx
    MetricsPanel.jsx

specs/
  spec.md
  plan.md
  tasks.md
```

## Documentación del proyecto

La carpeta `specs/` contiene los documentos que definen y organizan el desarrollo:

- `spec.md`: especificación del proyecto y criterios de aceptación.
- `plan.md`: planificación de la implementación.
- `tasks.md`: lista de tareas y seguimiento del desarrollo.

## Objetivo del proyecto

El objetivo es desarrollar un prototipo funcional que permita explorar las posibilidades de una interfaz de chat con inteligencia artificial y comprender cómo se puede medir, visualizar y acumular el consumo de recursos de un modelo de lenguaje durante una sesión de conversación.