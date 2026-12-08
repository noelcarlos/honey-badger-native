# @noelcarlos/honey-badger-native

Librería compartida de componentes React Native de Noel Carlos, hermana de
[`honey-badger-react`](https://github.com/noelcarlos/honey-badger-react): **mismos nombres de componentes, props y
tokens** cuando tiene sentido, sobre [NativeWind](https://www.nativewind.dev/) 4 (clases de Tailwind 3 en React Native).
Repo propio y publicada en GitHub Packages bajo `@noelcarlos`, como honey-badger-react y nclab.

## Componentes

| Componente | Qué es |
|---|---|
| `Button` | Variantes y tamaños de honey-badger-react (`default`, `outline`, `ghost`, `secondary`, `destructive`, `link`); `ghost` lleva el texto en `primary`, para que se lea como acción. En táctil, 56 dp por defecto |
| `Card` (+ `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`) | Las mismas partes que en la web |
| `InputField` / `Input` | Etiqueta + campo + ayuda o error (el error se anuncia). Controlado, sin react-hook-form |
| `IncrementalStepperCounter` | El *stepper* +/−: botones grandes (`secondary`) y "ajustable" para el lector de pantalla. `stepValue` sin ruido de decimales |
| `Dialog` | Hoja desde abajo (`sheet`) o centrado; el fondo y el botón atrás lo cierran |
| `Badge` | Variantes de la web y `reward` (ámbar, solo recompensas) |
| `ListItem` | Fila de lista de 56 dp como mínimo; con `onPress`, es un botón |
| `SegmentedControl` | Controlado (`value` / `onValueChange`); la opción elegida va rellena de `primary`; grupo de opciones para el lector de pantalla |
| `Notice` | Aviso dentro de la pantalla; `destructive` se anuncia al aparecer |
| `TimerDisplay` / `formatTime` | El número grande del temporizador, con cifras de ancho fijo |
| `Text`, `cn`, `TOKENS` | Texto con el color del tema, la unión de clases de honey-badger-react y la lista de tokens |

Ningún componente trae textos propios: lo que se ve o se lee en voz alta (`closeLabel`, `incrementLabel`...) lo pasa la
app, traducido.

## Tokens

Los componentes solo usan colores con nombre (`bg-primary`, `text-muted-foreground`, `border-input`...): los mismos que
honey-badger-react, listados en `TOKENS`. **Los valores los pone la app**, como colores de Tailwind que leen variables
CSS, así el modo claro y el oscuro cambian sin tocar los componentes:

```js
// tailwind.config.js de la app (Praxioflow: los colores salen de @praxioflow/pf-theme)
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}', './node_modules/@noelcarlos/honey-badger-native/dist/**/*.js'],
  presets: [require('nativewind/preset')],
  theme: { extend: { colors: { primary: 'rgb(var(--primary) / <alpha-value>)', /* ...un color por token */ } } },
};
```

y las variables (`--primary: 55 48 163`) con `vars()` de NativeWind en la raíz de la app.

## Desarrollo

```bash
pnpm install
pnpm test        # vitest + Testing Library sobre react-native-web (roles, estados, pulsaciones)
pnpm typecheck
pnpm build       # dist/ (esm + cjs + .d.ts) con tsup; el JSX va con el runtime de NativeWind
```

El JSX se compila contra `nativewind/jsx-runtime`: así `className` funciona en la app sin transformar `node_modules`.

## Consumo local sin publicar

```bash
pnpm build && pnpm pack          # aquí
pnpm add /ruta/a/noelcarlos-honey-badger-native-0.1.0.tgz   # en la app
```

## Publicación

Cada push a `main` compila, prueba y publica la versión de `package.json` en GitHub Packages
(`.github/workflows/npm-publish.yml`). Para instalarla hace falta `NODE_AUTH_TOKEN` con `read:packages` y, en el
`.npmrc` de la app, `@noelcarlos:registry=https://npm.pkg.github.com`.
