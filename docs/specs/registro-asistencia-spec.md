# FEATURE: Pantalla de Registro de Asistencia

## 1. Contexto y Objetivo
El estudiante debe poder registrar su asistencia a la clase de "Desarrollo de Aplicaciones Móviles". La interfaz debe ser clara y permitir el registro con un solo botón, simulando una validación básica de fecha y hora.

## 2. Requisitos de la Interfaz (UI)
- **Cabecera:** Título grande que diga "Clase: Desarrollo Móvil-ESFOT".
- **Estado Actual:** Un componente visual que muestre la fecha y hora actual.
- **Acción Principal:** Un botón grande y accesible (Touch Target adecuado) con el texto "Marcar Asistencia".
- **Feedback:** Un área de texto debajo del botón que permanecerá vacía hasta que se pulse el botón.

## 3. Criterios de Aceptación y Lógica
- Al presionar "Marcar Asistencia", el sistema debe validar si la hora actual está dentro del horario de la clase (simularemos que la clase es de 3:00 PM a 6:00 PM).
- **Happy Path:** Si está en horario, cambiar el estado visual, deshabilitar el botón y mostrar un mensaje verde: "Asistencia registrada correctamente".
- **Edge Case (Fuera de horario):** Si no está en horario, mantener el botón habilitado y mostrar un mensaje rojo: "Fuera de horario de clase".
- Separa la lógica de validación de horario en un Custom Hook llamado `useAttendance`.

## 4. Restricciones Técnicas
- Usa React Native 0.81.5.
- Todo debe estar estrictamente tipado con TypeScript.