# 07 – Tecnología del proyecto DOu

## Qué tecnología usamos y por qué
- **HTML + CSS + JavaScript puro.** Es el camino recomendado del curso: sin dependencias, sin build, abre sin errores en celular y computador, y es fácil de auditar por otra persona.
- **localStorage** para los datos. Cumple el requisito de "los datos se conservan al recargar" sin necesitar base de datos ni claves externas.
- **GitHub Pages** para publicar. Gratuito, público, con URL estable y despliegue automático desde la rama `main`.

## Cómo se ejecuta (local)
1. Clonar o descargar el repositorio.
2. Abrir `index.html` en el navegador (en Linux: `xdg-open index.html`, o `firefox index.html`).
3. No requiere servidor, npm ni claves.

## Cómo se publica
1. Subir `index.html`, `style.css` y `script.js` a la rama `main` del repositorio.
2. **Settings → Pages → Branch: `main` / `(root)` → Save**.
3. La URL queda en: `https://alexa68888.github.io/dou-app-equipo06/`

## Qué debe saber otra persona para continuar el proyecto
- El flujo tiene **4 pantallas** enlazadas: Inicio → Producto (1/3) → Reality Check (2/3) → Costo por uso (3/3).
- El estado (producto, precio, categoría, usos, pausa) se guarda en `localStorage` bajo la clave **`dou_estado`** y se restaura al cargar (función `cargar()` en `script.js`).
- Cálculos en `script.js`:
  - **Equivalencias cotidianas:** precio ÷ 6 (productos), ÷ 18 (comidas), ÷ 45 (mensualidades).
  - **Escenario hipotético:** precio × 1.05 (tasa 5% anual, informativo, no asesoría financiera).
  - **Costo por uso:** precio ÷ usos.
- La **investigación que sustenta el diseño** está en esta misma carpeta `docs/` (P1, P2 y backlog): 66 encuestas y 3 entrevistas motivaron los 5 ajustes documentados en `05-sprints.md`.
- Para modificar el texto de una pantalla, editar el bloque `<section>` correspondiente en `index.html`.

## Seguridad
Ninguna clave, token ni contraseña se subió al repositorio. El proyecto no consume APIs externas.
