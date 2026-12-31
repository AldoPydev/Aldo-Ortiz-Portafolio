# Portafolio Web — Aldo Ortiz

Sitio web personal para presentar proyectos, ejercicios de programación y formación académica. Incluye navegación multipágina, animaciones CSS y un botón de descarga de CV con barra de progreso animada.

---

## Vista previa

![Home](assets/img/foto1.webp)

---

## Tecnologías

| Categoría | Tecnología |
|-----------|-----------|
| Estructura | HTML5 semántico |
| Estilos | CSS3 (variables, animaciones, diseño responsive) |
| Interactividad | JavaScript vanilla (ES6+) |
| Iconos | [Iconify — Solar Pack](https://icon-sets.iconify.design/solar/) · Bootstrap Icons |
| Tipografía | Google Fonts — Poppins |
| Galería | [Fancybox 6](https://fancyapps.com/fancybox/) |

---

## Estructura del proyecto

```
Portafolio1/
├── index.html                        # Página de inicio
├── assets/
│   ├── css/
│   │   ├── global.css                # Importa todos los módulos CSS
│   │   ├── variables.css             # Variables de color, tamaño y borde
│   │   ├── normalize.css             # Reset de estilos
│   │   ├── animaciones.css           # Keyframes y clases de animación
│   │   ├── botones.css               # Estilos de botones reutilizables
│   │   ├── nav-bar.css               # Navbar responsive con menú móvil
│   │   ├── home.css                  # Sección hero / inicio
│   │   ├── pages.css                 # Cards de estudio y ejercicios
│   │   ├── proyect.css               # Vista detalle de proyecto
│   │   └── contact.css               # Formulario de contacto
│   ├── js/
│   │   └── main.js                   # Navbar toggle, estado activo y descarga de CV
│   ├── img/                          # Imágenes y recursos visuales
│   ├── doc/
│   │   └── CV PRUEBA.pdf             # Archivo CV descargable
│   └── pages/
│       ├── estudio.html              # Cursos y formación
│       ├── ejercicios.html           # Ejercicios de programación
│       ├── proyectos.html            # Listado de proyectos
│       ├── contacto.html             # Formulario de contacto
│       └── proyectos/
│           └── portafolio-laravel.html   # Detalle del proyecto Portafolio Laravel
└── README.md
```

---

## Funcionalidades

- **Navbar responsive**: menú lateral con animación de entrada en móvil, indicador de enlace activo al hacer clic.
- **Botón Descargar CV**: barra de progreso simulada con JavaScript, transición al estado completado y descarga automática del archivo PDF.
- **Galería de proyecto**: integración con Fancybox para visualizar imágenes en lightbox.
- **Animaciones de entrada**: clases CSS que activan transiciones al cargar cada sección.
- **Fondo decorativo**: círculo SVG posicionado con CSS puro, sin dependencias adicionales.

---

## Cómo ejecutar

Solo necesitas abrir `index.html` en un navegador. No requiere servidor ni dependencias de Node.

```bash
# Opción con VS Code + extensión Live Server
Clic derecho en index.html → "Open with Live Server"
```

---

## Autor

**Aldo Ortiz** — Ingeniero en Sistemas | Desarrollador Web Backend  
[GitHub](https://github.com/AldoPydev)
