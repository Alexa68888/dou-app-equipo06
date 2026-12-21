# Sprint 1 – Implementación del prototipo DOu

## Historias de usuario completadas
- HU-01: Desde **Inicio** puedo tocar "Analizar una compra" para llegar al formulario. ✅
- HU-02: Puedo **ingresar nombre, precio y categoría** del producto (pantalla 1/3). ✅
- HU-03: Veo el **Reality Check** con equivalencias cotidianas y escenario hipotético a 1 año (pantalla 2/3). ✅
- HU-04: Calculo el **costo por uso** con slider o ingreso manual de usos (pantalla 3/3). ✅
- HU-05: Puedo **pausar la compra** y recibir un **recordatorio en 24 h**. ✅
- HU-06: Mis datos **persisten al recargar** (localStorage). ✅

## Diferencias con el Figma y su justificación (dato)
Cada ajuste responde a evidencia de las 66 encuestas y 3 entrevistas (Progreso 2):

| # | Diferencia / decisión | Dato que la justifica |
|---|---|---|
| 1 | El botón "Ver Reality Check" usa **flecha** en lugar del icono de destellos. | Entrevista 2: el icono de destellos generaba dudas sobre funciones de IA o cálculos automáticos. |
| 2 | Se **aumentó el tamaño** de las notas aclaratorias en Reality Check. | Entrevista 2 (texto legal difícil de leer) + 16 de 66 encuestados señalaron tamaño/claridad de texto como mejora. |
| 3 | El título es "¿Cuánto te cuesta **cada uso**?" (antes "cada vez"). | Entrevista 3: expresa mejor el propósito de la pantalla. |
| 4 | Se permite **ingresar usos mayores a 365** manualmente. | Entrevista 2: el rango 1–365 era limitado para productos usados varios años. |
| 5 | Se añadió **pausar compra + recordatorio en 24 h**. | Entrevistas 1 y 2: dar tiempo al usuario para reflexionar antes de una compra impulsiva. |

## Fidelidad al diseño (lo que NO se cambió)
La identidad visual (colores, tipografía, tarjetas, botones) se conservó como en el Figma, porque los datos muestran que el diseño ya era claro:
- 54/66 calificaron la utilidad general de DOu como positiva.
- 53/66 consideraron útil o muy útil la función Reality Check.
- 51/66 valoraron el inicio claro y la información fácil de entender.
- 49/66 entendieron el costo por uso.

Por eso la iteración fue **puntual** (solo los 5 ajustes de la tabla), no un rediseño.

## Cierre del sprint
Sprint 1 **cerrado**: las 6 historias del flujo principal quedaron implementadas y verificadas en celular y computador. Las 5 diferencias con el Figma están documentadas con su dato. Pendiente para el siguiente sprint: validación de usabilidad de la nueva versión con al menos 2 usuarios (tarea planteada en el Progreso 2).
