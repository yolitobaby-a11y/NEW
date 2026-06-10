# Sitio Web Shih Tzu 🐾

Proyecto de sitio web responsivo sobre la raza Shih Tzu, desarrollado con HTML, CSS y JavaScript/TypeScript.

---

## Estructura del proyecto

```
shitzu-site/
├── index.html          → Página principal / landing
├── galeria.html        → Galería con modal interactivo
├── cuidados.html       → Guía de cuidados (POO con JS)
├── contacto.html       → Formulario de contacto (POO con TS)
├── css/
│   └── styles.css      → Estilos globales y responsive
├── js/
│   ├── nav.js          → Menú hamburguesa compartido
│   ├── galeria.js      → Lógica del modal de galería
│   ├── cuidados.js     → Clases JS: Acordeon, Cuidado, ContadorMascotas
│   ├── contacto.ts     → Fuente TypeScript: Campo, FormularioContacto
│   └── contacto.js     → JS compilado desde TypeScript
└── README.md
```

---

## Tecnologías utilizadas

- **HTML5** - Semántica y estructura de páginas
- **CSS3** - Variables CSS, Flexbox, Grid, animaciones, transiciones, media queries
- **JavaScript ES6+** - POO con clases, eventos, manipulación del DOM
- **TypeScript** - POO con interfaces, tipado estático, compilado con tsc

---

## Control de versiones (Git)

Comandos para inicializar el repositorio:

```bash
git init
git add .
git commit -m "primer commit: estructura base del sitio shih tzu"
```

Flujo de trabajo sugerido:

```bash
# cada vez que se hace un cambio
git add .
git commit -m "descripcion del cambio"

# para subir a GitHub
git remote add origin https://github.com/usuario/shitzu-site.git
git push -u origin main
```

Historial de versiones:
- **v1.0** - Estructura base, navbar, hero, cards
- **v1.1** - Galería con modal interactivo
- **v1.2** - Cuidados con POO JavaScript (acordeón + contador)
- **v1.3** - Contacto con POO TypeScript, validación de formulario
- **v1.4** - Responsive mobile, animaciones y transiciones

---

## Características implementadas

### Responsive
- Menú hamburguesa para móvil
- Grid que cambia de columnas según pantalla
- Media queries en 768px y 480px

### Animaciones y transiciones
- Hero con animación de entrada (bajarTexto)
- Cards con hover (translateY + sombra)
- Galería con zoom y overlay deslizante
- Modal con zoomIn
- Pata animada con loop infinito

### POO con JavaScript (cuidados.js)
- `Cuidado` - modelo de cada item del acordeón
- `Acordeon` - gestiona y renderiza la lista
- `ContadorMascotas` - contador interactivo con lógica de mensajes

### POO con TypeScript (contacto.ts)
- Interface `DatosFormulario` y `CampoFormulario`
- Clase `Campo` - representa y valida un input del form
- Clase `FormularioContacto` - orquesta la validación y envío
