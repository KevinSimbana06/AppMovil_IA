# Reglas Globales del Proyecto de Asistencia (Mobile App Dev Class)

## 1. Stack Tecnológico
- Framework: React Native 0.81.5 (Bare Workflow o Expo, según tu setup).
- Lenguaje: TypeScript estricto.
- Estilos: StyleSheet nativo de React Native.

## 2. Convenciones de Código
- Utiliza siempre Functional Components y Custom Hooks.
- El tipado de TypeScript debe ser estricto; prohíbe el uso de `any`.
- Aplica los principios SOLID, manteniendo alta cohesión y bajo acoplamiento.

## 3. Estructura del Proyecto
- Pantallas principales en: `/src/screens`
- Componentes reutilizables en: `/src/components`
- Lógica de negocio y contexto en: `/src/hooks` y `/src/context`
- Llamadas simuladas/reales a la API en: `/src/services`

## 4. Prohibiciones
- NUNCA quemes tokens de API o credenciales en el código fuente.
- No inventes librerías de terceros; cíñete a las dependencias estándar de React Native 0.81.5.

## 5. Flujo de Trabajo
- Para cualquier refactor o creación de features, utiliza siempre el "Plan Mode" antes de escribir código. Haz un esquema de los archivos que vas a modificar.