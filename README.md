# NTC Computer Shop

A Laravel-powered storefront for NTC Computer Shop. The homepage is rendered with Blade, while the catalog interactions and styling are bundled with Vite.

## Features

- Product catalog and PC build information from a JSON data file
- Bilingual storefront content
- Catalog search, product galleries, and PC build selection
- Responsive storefront sections for products, store information, and contact details

## Requirements

- PHP 8.4.1 or later, with the `fileinfo` and `pdo_mysql` extensions
- Composer
- Node.js 20.19+ or 22.12+, with npm
- MySQL

## Set up locally

Install the PHP and JavaScript dependencies, create your local environment file, and generate an application key:

```sh
composer install
cp .env.example .env
php artisan key:generate
npm ci
npm run build
```

In PowerShell, `cp` also works as an alias for `Copy-Item`.

### Configure the database

Create a MySQL database named `ntc_computer_shop`. Update these values in `.env` if your local MySQL settings differ:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ntc_computer_shop
DB_USERNAME=root
DB_PASSWORD=
```

Run the database migrations:

```sh
php artisan migrate
```

### Start the app

```sh
php artisan serve
```

Open the local URL printed by Artisan, usually `http://127.0.0.1:8000`. To work on the frontend with Vite hot reload, run this in a second terminal:

```sh
npm run dev
```

## Tests and assets

Run the Laravel test suite with:

```sh
composer test
```

Build production frontend assets with:

```sh
npm run build
```

## Project structure

| Path | Purpose |
| --- | --- |
| `routes/web.php` | Web routes |
| `app/Http/Controllers/StorefrontController.php` | Loads the catalog and prepares storefront category data |
| `resources/views/storefront/` | Blade storefront page and sections |
| `resources/data/storefront-data.json` | Product and PC build catalog |
| `resources/js/storefront.js` | Storefront interactions |
| `resources/css/global.css` | Storefront styles |

## Deployment

This is a Laravel application and needs hosting that supports PHP; it is not a static GitHub Pages site. The GitHub Actions workflow runs the frontend build and Laravel tests on pushes and pull requests to `main`.
