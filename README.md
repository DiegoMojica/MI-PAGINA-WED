# Escalvia

Página de Escalvia, desarrollo de software en Villavicencio, Colombia: **https://escalvia.com**

Hecha con React 19, Vite y Tailwind CSS. escalvia.com está en Netlify y se publica con `npm run build` y `netlify deploy --prod --no-build --dir=dist` (subir a `main` no basta).

```
npm install
npm run dev
npm run build
```

- `src/datos.js`: textos, servicios, preguntas y enlaces
- `src/App.jsx`: secciones de la página
- `src/Vitrina.jsx`: sistemas que se muestran en la portada
- `src/Contacto.jsx`: formulario (FormSubmit y WhatsApp)
- `public/_headers`: cabeceras de seguridad
