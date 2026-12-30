# AnimeTierMaker

Armá un ranking de anime, ordená las series por nivel y descargá el resultado en PNG. El tablero se guarda en tu navegador y podés probarlo sin crear una cuenta.

![Ranking con series en las filas S y A, buscador y colección](./preview.png)

## Probalo en un minuto

1. En **Añadir a**, elegí **Fila S** y tocá la portada de una serie. También podés seleccionarla con Tab y Enter.
2. Arrastrá otra serie al tablero. Para cambiar el nombre de una fila, hacé clic en su letra.
3. Editá el título y usá **Descargar PNG**. La imagen incluye el ranking y deja afuera los controles y la colección.

## Cómo funciona

- **React y dnd kit** gestionan dos tipos de movimiento, reordenar filas y mover series. Cada serie conserva su identificador de MyAnimeList para evitar duplicados.
- **Jikan** permite buscar a partir de tres caracteres. Al cambiar el texto se cancela la consulta anterior. Las seis ilustraciones iniciales están incluidas en el proyecto.
- **localStorage** conserva el título, las filas y las posiciones. **Supabase** es opcional y permite publicar una colección como plantilla. Al importar una plantilla, las series vuelven a la colección para que cada persona las ordene.
- **html-to-image** genera el PNG en el navegador.

## Desarrollo local

Probado con Node.js 20.19.6 y npm.

```sh
npm ci
npm run dev
```

Para habilitar la galería y el inicio de sesión con Google, configurá el proveedor en Supabase, ejecutá [database.sql](./database.sql) en un proyecto nuevo y copiá [.env.example](./.env.example) a `.env.local`. Completá `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con la URL y la clave pública del proyecto. Reiniciá el servidor.

Corré `npm run lint` y `npm run build` para validar los cambios.
