<div align="center">

# ☀️ DAYLIGHT S.C.

### Daylight Software Company — Desarrollo de soluciones tecnológicas

**Sitio oficial de la empresa: quiénes somos, proyectos, clientes y contacto directo.**

[![Sitio en vivo](https://img.shields.io/badge/Sitio%20en%20vivo-daylight--sc.vercel.app-3533cd?style=for-the-badge&logo=vercel&logoColor=white)](https://daylight-sc.vercel.app)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-+52%20695%20114%202066-25d366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/526951142066)

![HTML5](https://img.shields.io/badge/HTML5-05051a?style=flat-square&logo=html5&logoColor=e34f26)
![CSS3](https://img.shields.io/badge/CSS3-05051a?style=flat-square&logo=css3&logoColor=1572b6)
![JavaScript](https://img.shields.io/badge/JavaScript-05051a?style=flat-square&logo=javascript&logoColor=f7df1e)
![Sin dependencias](https://img.shields.io/badge/dependencias-0-4b4aea?style=flat-square)
![Responsive](https://img.shields.io/badge/responsive-m%C3%B3vil%20%7C%20escritorio-8fe3f0?style=flat-square)
![Hecho en Sinaloa](https://img.shields.io/badge/hecho%20en-Sinaloa%2C%20M%C3%A9xico-3533cd?style=flat-square)

<br/>

<img src="docs/preview-desktop.png" alt="Vista de escritorio de la landing de Daylight S.C." width="100%"/>

</div>

---

## ✨ Qué incluye

| | Sección | Descripción |
|---|---|---|
| 🏢 | **Nosotros** | Presentación de la empresa y sus cuatro valores: claridad, calidad, cercanía y crecimiento. |
| 🛠️ | **Servicios** | Desarrollo web, apps móviles, sistemas empresariales y automatización con IA. |
| 🗂️ | **Proyectos** | Portafolio con filtros por categoría y ficha de detalle de cada proyecto. |
| 🤝 | **Clientes** | Carrusel de logos y testimonios. |
| 💬 | **Chat en vivo** | Integración con Tawk.to, o un chat propio que pasa la conversación a WhatsApp. |
| 📱 | **WhatsApp** | Botón flotante y mensaje listo para enviar. |
| ✉️ | **Correo** | Formulario con validación que arma el correo o el mensaje de WhatsApp. |

## 🎨 Identidad visual

La paleta sale del membretado oficial de la empresa:

| Color | Hex | Uso |
|---|---|---|
| ![](https://img.shields.io/badge/-%20%20%20%20%20%20-05051a?style=flat-square) | `#05051a` | Negro de marca (inicio del degradado) |
| ![](https://img.shields.io/badge/-%20%20%20%20%20%20-3533cd?style=flat-square) | `#3533cd` | Índigo (fin del degradado) |
| ![](https://img.shields.io/badge/-%20%20%20%20%20%20-4b4aea?style=flat-square) | `#4b4aea` | Violeta de acento |
| ![](https://img.shields.io/badge/-%20%20%20%20%20%20-8fe3f0?style=flat-square) | `#8fe3f0` | Cian del patrón de pétalos |

Tipografías: **League Spartan** (títulos) y **Open Sans** (texto).

<details>
<summary><b>📸 Ver más capturas</b></summary>
<br/>

<div align="center">
<img src="docs/preview-mobile.png" alt="Vista móvil" width="300"/>
&nbsp;&nbsp;
<img src="docs/preview-full.png" alt="Página completa" width="420"/>
</div>
</details>

## 🚀 Ejecutar en local

No requiere instalación ni proceso de build.

```bash
git clone https://github.com/amirrivera/daylight-sc.git
cd daylight-sc
python3 -m http.server 5173
```

Abre <http://localhost:5173>.

## 🗂️ Estructura

```
├── index.html         Página principal
├── css/styles.css     Estilos (la paleta vive en :root)
├── js/
│   ├── config.js      WhatsApp, correo, horario y chat en vivo
│   ├── data.js        Proyectos, clientes y testimonios
│   └── main.js        Filtros, modal, chat y formulario
├── assets/            Favicon, patrón de pétalos, logos e imágenes
└── docs/              Capturas para este README
```

## ✏️ Cómo actualizar el contenido

- **Proyectos y clientes:** edita `js/data.js`. Las imágenes van en `assets/` y se
  referencian con `imagen: "assets/proyectos/mi-proyecto.jpg"`.
- **Datos de contacto:** edita `js/config.js`.
- **Chat en vivo con asesor:** pega tu `tawkPropertyId` y `tawkWidgetId` de
  [tawk.to](https://www.tawk.to) en `js/config.js`. Si están vacíos se usa el chat propio.

Cada `git push` a `main` vuelve a publicar el sitio en Vercel.

## 📬 Contacto

**Daylight S.C.** · Sinaloa, México
📞 +52 695 114 2066 · 🌐 [www.daylightsc.com](https://www.daylightsc.com)

<div align="center">
<sub>© Daylight S.C. — Todos los derechos reservados.</sub>
</div>
