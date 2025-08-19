# 🎉 Amigo Secreto

Una aplicación web interactiva para sortear amigos secretos de manera fácil y divertida. Desarrollada con HTML, CSS y JavaScript vanilla.

![Amigo Secreto](./assets/amigo-secreto.png)

## 🚀 Características

- ✅ **Interfaz intuitiva**: Diseño moderno y responsivo
- ✅ **Validación inteligente**: Solo acepta nombres válidos (sin números ni caracteres especiales)
- ✅ **Sorteo aleatorio**: Algoritmo justo para seleccionar el amigo secreto
- ✅ **Gestión de lista**: Visualización en tiempo real de los participantes
- ✅ **Reinicio rápido**: Función "Jugar Nuevamente" para múltiples sorteos
- ✅ **Accesibilidad**: Soporte para navegación por teclado (Enter para agregar)

## 🎮 Cómo usar

1. **Agregar participantes**: Escribe el nombre de un amigo y haz clic en "Añadir" (o presiona Enter)
2. **Visualizar lista**: Los nombres aparecerán automáticamente en la lista
3. **Realizar sorteo**: Haz clic en "Sortear amigo" para seleccionar aleatoriamente
4. **Jugar nuevamente**: Usa el botón "Jugar Nuevamente" para reiniciar completamente

## 🛠️ Tecnologías utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Diseño moderno con variables CSS y efectos hover
- **JavaScript ES6+**: Lógica de la aplicación con funciones puras
- **Google Fonts**: Tipografías Inter y Merriweather

## 📁 Estructura del proyecto

```
amigo-secreto/
├── index.html          # Estructura principal
├── style.css           # Estilos y diseño
├── app.js             # Lógica de la aplicación
├── assets/            # Recursos multimedia
│   ├── amigo-secreto.png
│   └── play_circle_outline.png
└── README.md          # Documentación
```

## 🚦 Instalación y uso local

1. **Clona el repositorio**:
   ```bash
   git clone https://github.com/halo140/amigo-secreto.git
   ```

2. **Navega al directorio**:
   ```bash
   cd amigo-secreto
   ```

3. **Abre el archivo**:
   - Opción 1: Abre `index.html` directamente en tu navegador
   - Opción 2: Usa un servidor local:
     ```bash
     # Con Python
     python -m http.server 8000
     
     # Con Node.js (si tienes http-server instalado)
     npx http-server
     ```

4. **Visita**: `http://localhost:8000` (si usas servidor local)

## 🎯 Funcionalidades técnicas

### Validación de entrada
- **Expresión regular**: `^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$`
- **Soporte completo**: Caracteres en español (acentos, ñ, ü)
- **Prevención de errores**: No permite campos vacíos, números o caracteres especiales

### Algoritmo de sorteo
- **Generación aleatoria**: `Math.random()` + `Math.floor()`
- **Distribución uniforme**: Cada participante tiene la misma probabilidad
- **Validación previa**: Verifica que existan participantes antes del sorteo

## 🎨 Personalización

### Colores (CSS Variables)
```css
:root {
    --color-primary: #4B69FD;    /* Azul principal */
    --color-secondary: #FFF9EB;  /* Fondo crema */
    --color-button: #fe652b;     /* Botón naranja */
    --color-text: #444444;       /* Texto principal */
}
```

### Fuentes
- **Títulos**: Merriweather (serif, elegante)
- **Interfaz**: Inter (sans-serif, moderna)


## 👨‍💻 Autor

**Tu Nombre**
- GitHub: [@halo140](https://github.com/halo140)


⭐ **¡Si te gusta este proyecto, no olvides darle una estrella!** ⭐


*Desarrollado con ❤️ y JavaScript*
