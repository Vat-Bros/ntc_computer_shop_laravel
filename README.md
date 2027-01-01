<div align="center">

# 🖥️ NTC Computer Shop

### A modern storefront for computers, components, and accessories

[![Laravel CI](https://github.com/Vat-Bros/ntc_computer_shop_laravel/actions/workflows/laravel.yml/badge.svg)](https://github.com/Vat-Bros/ntc_computer_shop_laravel/actions/workflows/laravel.yml)
![Laravel 13](https://img.shields.io/badge/Laravel-13-FF2D20?logo=laravel&logoColor=white)
![PHP 8.4+](https://img.shields.io/badge/PHP-8.4%2B-777BB4?logo=php&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20.19%2B%20or%2022.12%2B-339933?logo=nodedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

</div>

NTC Computer Shop is a responsive, bilingual storefront built with Laravel and Blade. Its catalog and PC build data are maintained in JSON, with Vite powering the frontend assets.

## ✨ Features

- 🌐 Bilingual storefront content
- 🛍️ Product catalog with search and image galleries
- 🧩 PC build selection and product information
- 📱 Responsive layout for desktop and mobile
- ⚡ Vite-powered frontend development and production builds

## 🧰 Tech stack

| Layer | Technology |
| --- | --- |
| Application | Laravel 13, PHP 8.4+ |
| Views | Blade |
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

Apply migrations:

```sh
php artisan migrate
```

### Run locally

```sh
php artisan serve
```

Visit the URL printed by Artisan, usually `http://127.0.0.1:8000`. For frontend hot reload, run `npm run dev` in a second terminal.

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

## 📁 Project structure

| Path | Description |
| --- | --- |
| `routes/web.php` | Web routes |
| `app/Http/Controllers/StorefrontController.php` | Loads catalog data and prepares category information |
| `resources/views/storefront/` | Storefront page and Blade sections |
| `resources/data/storefront-data.json` | Product and PC build catalog |
| `resources/js/storefront.js` | Storefront interactions |
| `resources/css/global.css` | Storefront styles |

## 🌍 Deployment

This project requires hosting that supports PHP and Laravel. It is not a static GitHub Pages site.
