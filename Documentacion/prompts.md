PROMPTS – Colorfly Studio

1. Información del proyecto

Proyecto: Colorfly Studio
Autora: Viviana Mutis
Herramienta de inteligencia artificial: ChatGPT
Tipo de proyecto: Aplicación web estática e interactiva.

2. Objetivo de los prompts

Los prompts utilizados durante el desarrollo de Colorfly Studio tuvieron como finalidad orientar la construcción de una aplicación web para generar paletas de colores, mejorar su funcionamiento, resolver errores y comprender las tecnologías empleadas.

Se procuró formular instrucciones específicas, indicando qué se necesitaba desarrollar, qué elementos debían conservarse y qué resultados se esperaban.

3. Prompts utilizados durante el desarrollo

3.1. Planificación y estructura del proyecto

Prompt:

"Quiero desarrollar una aplicación web llamada Colorfly Studio, un generador de paletas de colores. Ayúdame a organizar el proyecto por etapas, establecer su estructura de carpetas y definir las funcionalidades necesarias. Quiero aprender durante el proceso y trabajar paso a paso."

Propósito: establecer la organización inicial del proyecto y definir las etapas de desarrollo.

3.2. Estructura HTML semántica

Prompt:

"Ayúdame a construir la estructura HTML de Colorfly Studio utilizando HTML5 semántico. Organiza el encabezado, los controles, el área donde aparecerán las tarjetas de colores y los botones de acciones. Mantén los identificadores necesarios para conectar CSS y JavaScript."

Propósito: crear una estructura organizada, accesible y fácil de mantener.

3.3. Diseño y organización CSS

Prompt:

"Ayúdame a organizar el archivo CSS de Colorfly Studio, corregir errores de sintaxis y mantener la identidad visual del proyecto. No alteres las dimensiones, la estructura ni la distribución de las tarjetas de colores."

Propósito: mejorar la organización del código y corregir errores sin afectar el diseño establecido.

3.4. Generación dinámica de colores

Prompt:

"Explícame cómo generar paletas aleatorias de 6, 8 y 9 colores utilizando JavaScript. Necesito que la cantidad de tarjetas se genere dinámicamente según la opción seleccionada por el usuario."

Propósito: implementar la generación dinámica de paletas mediante arreglos, funciones y manipulación del DOM.

3.5. Conversión de formatos

Prompt:

"Explícame cómo generar y convertir colores entre los formatos HEX, RGBA y HSL utilizando JavaScript, para que el usuario pueda seleccionar el formato de visualización."

Propósito: implementar los diferentes formatos de representación de colores.

3.6. Bloqueo de colores

Prompt:

"Quiero implementar una función que permita bloquear una tarjeta de color para conservar ese color cuando el usuario genere una nueva paleta. Explícame cómo hacerlo sin afectar los demás colores."

Propósito: permitir que el usuario conserve colores seleccionados durante la generación de nuevas paletas.

3.7. Edición y eliminación

Prompt:

"Ayúdame a implementar las funciones para editar y eliminar individualmente los colores de una paleta. Las acciones deben actualizar correctamente la visualización de las tarjetas."

Propósito: incorporar herramientas de personalización de las paletas.

3.8. Reorganización de tarjetas

Prompt:

"Quiero permitir que el usuario pueda reorganizar las tarjetas de colores mediante arrastrar y soltar. Ayúdame a implementar esta funcionalidad con JavaScript."

Propósito: mejorar la interacción y permitir organizar libremente los colores.

3.9. Copia de códigos de color

Prompt:

"Explícame cómo utilizar JavaScript para copiar el código de color de una tarjeta al portapapeles y mostrar una notificación cuando la acción se complete."

Propósito: facilitar la copia de los códigos y ofrecer una respuesta visual al usuario.

3.10. Guardado y recuperación de paletas

Prompt:

"Ayúdame a implementar las funciones para guardar y recuperar paletas utilizando localStorage, de manera que el usuario pueda conservar sus combinaciones de colores en el navegador."

KIMI:

## 🤖 Prompts utilizados durante el desarrollo

### Prompt 1: Conversión de color HSL a RGB
- **Contexto:** Necesitaba convertir un color HSL a formato RGB para luego generar HEX y RGBA. No recordaba la fórmula matemática exacta.
- **Prompt usado:**
  &gt; "Estoy aprendiendo JavaScript vanilla y estoy construyendo un generador de paletas de colores. Necesito la fórmula matemática estándar para convertir un color HSL a RGB, explicada paso a paso. Dame solo la fórmula y una breve explicación de cada variable (c, x, m), sin escribir el código completo — quiero implementarlo yo."
- **¿Por qué está bien diseñado?** Incluye contexto (qué proyecto), el lenguaje, una restricción clara ("sin el código completo") y el formato de salida deseado.
- **Resultado:** Me devolvió la fórmula con explicaciones. La implementé yo y la verifiqué con casos conocidos (rojo, verde, azul puros).

### Prompt 2: [tu siguiente ejemplo...]

### Prompt 3: [tu siguiente ejemplo...]

### 💡 Lecciones aprendidas sobre prompting
- Mientras más contexto específico doy (lenguaje, nivel, objetivo), mejores respuestas obtengo.
- Pedir "explica la lógica" en vez de "dame el código" me ayuda a aprender y a cumplir el reto de implementarlo por mi cuenta.
- Siempre verifico lo que me devuelve la IA con pruebas (console.log con valores conocidos), porque puede cometer errores.