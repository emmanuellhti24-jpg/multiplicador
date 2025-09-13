# Multiplicador (HTML + CSS + JS)

Aplicación web sencilla que permite ingresar dos números, validarlos y mostrar su producto. Incluye manejo básico de errores, accesibilidad y estilos responsivos.

## Uso
1. Ingresa un número en "Número A".
2. Ingresa otro número en "Número B".
3. Haz clic en "Multiplicar".
4. Se mostrará el resultado en la sección de resultado.
5. Puedes limpiar el formulario con el botón "Limpiar".

## Archivos
- `index.html`: estructura principal del documento.
- `styles.css`: estilos visuales (tema oscuro simple).
- `script.js`: lógica de validación y multiplicación.

## Cómo ejecutar localmente
Solo abre `index.html` en tu navegador (doble clic) o sirve la carpeta con un servidor estático (opcional).

### Servir con un servidor estático simple (opcional)
Si tienes Python instalado:
```powershell
python -m http.server 8080
```
Luego abre: http://localhost:8080

## Subir a GitHub (PowerShell en Windows)
Asegúrate de estar en la carpeta del proyecto.
```powershell
cd "c:/Users/emman/OneDrive/Documentos/sublimetext/prueba2"
 git init
 git add .
 git commit -m "Proyecto multiplicador inicial"
 git branch -M main
 git remote add origin https://github.com/TU_USUARIO/multiplicador.git
 git push -u origin main
```
Reemplaza `TU_USUARIO` por tu usuario real de GitHub y crea primero el repositorio vacío en GitHub con el mismo nombre (`multiplicador`).

## Publicar con GitHub Pages
1. Ve a tu repositorio en GitHub.
2. Settings > Pages.
3. En "Source" selecciona `Deploy from a branch`.
4. Selecciona la rama `main` y la carpeta `/root` (o `/`), guarda.
5. Espera unos segundos; obtendrás una URL del tipo: `https://tu_usuario.github.io/multiplicador/`

## Mejoras posibles
- Tests con Playwright o Cypress.
- Internacionalización.
- Persistir últimos números con LocalStorage.
- Modo claro/oscuro dinámico.

## Licencia
Libre uso educativo.
