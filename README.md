<div align="center">

# 🖥️ NTC Computer Shop

### A modern storefront for computers, components, and accessories

[![Laravel CI](https://github.com/Vat-Bros/ntc_computer_shop_laravel/actions/workflows/laravel.yml/badge.svg)](https://github.com/Vat-Bros/ntc_computer_shop_laravel/actions/workflows/laravel.yml)
![Laravel 13](https://img.shields.io/badge/Laravel-13-FF2D20?logo=laravel&logoColor=white)
![Inertia.js 3](https://img.shields.io/badge/Inertia.js-3-9553E9?logo=inertia&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![PHP 8.4+](https://img.shields.io/badge/PHP-8.4%2B-777BB4?logo=php&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20.19%2B%20or%2022.12%2B-339933?logo=nodedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

</div>

NTC Computer Shop is a responsive, bilingual storefront built with Laravel, Inertia.js, and React. Its catalog is stored in relational MySQL tables, with Vite powering the frontend assets.

## 🧭 Contents

- [Features](#-features)
- [Tech stack](#-tech-stack)
- [Get started](#-get-started)
- [Tests and builds](#-tests-and-builds)
- [Catalog data](#-catalog-data)
- [Project structure](#-project-structure)
- [Deployment](#-deployment)

## ✨ Features

- 🇰🇭 / 🇬🇧 Switch between Khmer and English; remember the selected language in the browser
- 🔎 Search the product catalog
- 🛍️ Browse product details and image galleries
- 🧩 Explore PC build options and product information
- 📱 Responsive layout for desktop and mobile
- ⚡ Vite-powered frontend development and production builds

## 🏗️ How it works

```mermaid
flowchart LR
    Visitor --> Route["Laravel route"]
    Route --> Controller["StorefrontController"]
    Controller --> Database["MySQL catalog"]
    Controller --> Inertia["Inertia response"]
    Database -. initial import .-> Data["storefront-data.json"]
    Inertia --> React["React storefront"]
    Assets["Vite CSS and JavaScript"] --> React
    React --> Browser["Interactive catalog"]
```

## 🧰 Tech stack

| Layer | Technology |
| --- | --- |
| Application | Laravel 13, PHP 8.4+ |
| UI | Inertia.js 3, React 19 |
| Frontend | JavaScript, CSS, Vite 8 |
| Database | MySQL |

## 🚀 Get started

### Requirements

- PHP 8.4.1+ with the `fileinfo` and `pdo_mysql` extensions
- [Composer](https://getcomposer.org/)
- Node.js 20.19+ or 22.12+, with npm
- MySQL

### Install

```sh
composer install
cp .env.example .env
php artisan key:generate
npm ci
npm run build
```

In PowerShell, `cp` is an alias for `Copy-Item`.

### Configure MySQL

Create a database named `ntc_computer_shop`, then update the database values in `.env` as needed:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ntc_computer_shop
DB_USERNAME=root
DB_PASSWORD=
```

Create the Laravel tables and import the initial storefront catalog into MySQL:

```sh
php artisan migrate --seed
```

### Run locally

```sh
php artisan serve
```

Visit the URL printed by Artisan, usually `http://127.0.0.1:8000`. For frontend hot reload, run `npm run dev` in a second terminal. The storefront and product insert form are views inside the same React SPA at `/`.

## 🧪 Tests and builds

Run the Laravel test suite:

```sh
composer test
```

Build optimized frontend assets:

```sh
npm run build
```

The [Laravel CI workflow](https://github.com/Vat-Bros/ntc_computer_shop_laravel/actions/workflows/laravel.yml) builds the frontend and runs tests on pushes and pull requests to `main`.

## 🗂️ Catalog data

The storefront reads catalog data from normalized MySQL tables: `products`, `product_categories`, `product_translations`, `product_variants`, `product_specifications`, `product_gallery_images`, and `pc_builds` with their ordered parts. The `storefront_translations` table holds the English and Khmer interface text. On first setup, `StorefrontCatalogSeeder` imports the initial data from [`resources/data/storefront-data.json`](resources/data/storefront-data.json); later seed runs leave existing catalog records unchanged. Upgrading from the previous JSON-backed schema migrates its saved catalog into these tables.

## 📁 Project structure

| Path | Description |
| --- | --- |
| `routes/web.php` | Web routes |
| `app/Http/Controllers/StorefrontController.php` | Loads the MySQL catalog and prepares category information |
| `resources/js/Pages/Storefront.tsx` | React SPA storefront and view navigation |
| `resources/js/app.tsx` | React application entry point |
| `resources/views/layouts/app.blade.php` | Laravel HTML shell and initial SPA data |
| `resources/data/storefront-data.json` | Initial catalog data imported by the seeder |
| `database/seeders/StorefrontCatalogSeeder.php` | Imports initial catalog data into MySQL |
| `resources/css/global.css` | Storefront styles |

## 🌍 Deployment

This project requires hosting that supports PHP and Laravel. It is not a static GitHub Pages site. For a production deployment:

1. Configure the host to serve Laravel from the `public/` directory.
2. Set production environment values, including `APP_ENV=production`, `APP_DEBUG=false`, a secure `APP_KEY`, and the database connection.
3. Install production dependencies and build frontend assets:

   ```sh
   composer install --no-dev --optimize-autoloader
   npm ci
   npm run build
   ```

4. Run migrations and seed the catalog if it has not yet been imported:

   ```sh
   php artisan migrate --force --seed
   ```

The GitHub Actions workflow verifies builds and tests; it does not deploy the application.
