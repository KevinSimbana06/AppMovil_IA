---
name: bootstrap workspace instructions skill
description: "Guidelines for creating or updating workspace-scoped instructions in the proyectoAI Expo Router app."
---

# SKILL: Geolocalización y Permisos en React Native

## Contexto
Aplica estas reglas ÚNICAMENTE cuando estés implementando validación de ubicación para el registro de asistencia del estudiante.

## Mejores Prácticas de Implementación
1. **Manejo de Permisos:** Antes de solicitar la ubicación, verifica siempre el estado del permiso. Si el usuario lo denegó previamente, muestra un mensaje amigable explicando por qué la app necesita acceder al GPS para registrar la asistencia.
2. **Eficiencia:** Para la asistencia, solo necesitamos una lectura de ubicación única (`getCurrentPosition`), no es necesario un seguimiento en tiempo real (`watchPosition`) para evitar agotar la batería.
3. **Manejo de Errores:** Contempla los casos donde el GPS esté apagado, la señal sea débil (timeout) o el estudiante esté fuera del rango del aula (ej. a más de 50 metros de las coordenadas de la clase).

## Testing
- Al generar tests para componentes que usan esta Skill, "mockea" (simula) siempre los servicios de geolocalización para que las pruebas sean deterministas.