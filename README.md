# Djerelo — Webpack migration

This project was migrated from a Gulp-based workflow to Webpack. The Webpack configuration provides SCSS compilation, asset handling (images, fonts), file name hashing for cache busting, and a development server with HMR.

## Technologies

- HTML5
- SCSS / CSS3
- JavaScript
- Webpack 5
- HtmlWebpackPlugin
- MiniCssExtractPlugin (production CSS extraction)
- html-loader, xml-loader, csv-loader
- Webpack asset modules for images and fonts

## Project Structure

```text
project/
├── src/
│   ├── index.html
│   ├── contacts.html
│   ├── scss/
│   │   └── style.scss
│   ├── js/
│   │   └── main.js
│   ├── img/
│   │   └── ...
│   └── fonts/
│       └── Raleway-Regular.woff2
├── dist/ (generated)
├── webpack.config.cjs
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Features implemented (requirements)

- File name hashing for cache busting: JS/CSS/assets use `[contenthash]`.
- Local font support: `src/fonts/` and `@font-face` in `src/scss/style.scss` (placeholder provided).
- Images handling via Webpack asset modules; HTML templates are processed by `html-loader` and `HtmlWebpackPlugin`.
- CSS/SCSS integration with `sass-loader` and extraction via `mini-css-extract-plugin` in production.
- Optimized usage of external libraries via `splitChunks` and `runtimeChunk` to reduce bundle size.

## Installation

Install project dependencies:

```bash
npm install
```

## Development Mode

Run the development server with HMR:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Production Build

Create a production build:

```bash
npm run build
```

Built files will be in `dist/`.

## Notes

- If you want to use local fonts, place `.woff` / `.woff2` files into `src/fonts/` and update `@font-face` in `src/scss/style.scss`.
- To copy other static assets or fine-tune caching, consider adding `copy-webpack-plugin` or additional cache rules.

## Scripts

- `npm run dev` — start `webpack-dev-server` (development, HMR) on port 3000
- `npm run build` — create production build into `dist/`
- `npm run clean` — remove `dist/`

## Author

Copyright © 2026 Oleksandr Bielik.
