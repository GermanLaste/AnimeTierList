# AnimeTierMaker

Armá un ranking de anime, ordená las series por nivel y descargá el resultado en PNG. El tablero se guarda en tu navegador y podés probarlo sin crear una cuenta.

![Ranking de anime con portadas de Kitsu, buscador y colección](./preview.png)

[Abrir AnimeTierMaker en el navegador](https://anime-tier-list-hazel.vercel.app/)

## Probalo en un minuto

1. En **Añadir a**, elegí **Fila S** y tocá la portada de una serie. También podés seleccionarla con Tab y Enter.
2. Arrastrá otra serie al tablero. Para cambiar el nombre de una fila, hacé clic en su letra.
3. Editá el título y usá **Descargar PNG**. La imagen incluye el ranking y deja afuera los controles y la colección.

## Cómo funciona

- **React y dnd kit** gestionan dos tipos de movimiento, reordenar filas y mover series. Cuando una serie tiene identificador en MyAnimeList, se conserva para reconocer las listas guardadas.
- [Kitsu](https://kitsu.app/) permite buscar a partir de tres caracteres. Al cambiar el texto se cancela la consulta anterior. Las seis ilustraciones iniciales están incluidas en el proyecto.
- **localStorage** conserva el título, las filas y las posiciones. **Supabase** es opcional y permite publicar una colección como plantilla. Al importar una plantilla, las series vuelven a la colección para que cada persona las ordene.
- **html-to-image** genera el PNG en el navegador.

## Desarrollo local

Probado con Node.js 20.19.6 y npm.

```sh
npm ci
npm run dev
```

El buscador funciona sin claves. [Jikan cerró su API pública](https://github.com/jikan-me/jikan-rest/issues/613). Para usar una instancia propia, definí `VITE_JIKAN_URL` con la URL base que termina en `/v4` y reiniciá el servidor.

Vite y Vercel sirven las portadas de Kitsu desde `/covers/` para incluirlas en el PNG. En un alojamiento estático sin esa ruta, el tablero muestra las portadas externas y el PNG conserva los títulos.

Para habilitar la galería y el inicio de sesión con Google, configurá el proveedor en Supabase, ejecutá [database.sql](./database.sql) en un proyecto nuevo y copiá [.env.example](./.env.example) a `.env.local`. Completá `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con la URL y la clave pública del proyecto. Reiniciá el servidor.

Corré `npm run lint` y `npm run build` para validar los cambios.
