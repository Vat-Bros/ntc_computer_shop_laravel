# NTC Computer Shop

The NTC Computer storefront is a Laravel application with a Blade-rendered homepage. Product and PC build information is stored in `resources/data/storefront-data.json`; the JavaScript provides bilingual text, catalog search, product galleries, and PC build selection.

## Requirements

- PHP 8.4.1 or newer with the `fileinfo` and `pdo_mysql` extensions
- Composer
- Node.js 20.19+ or 22.12+ and npm

## Run locally

```sh
composer install
cp .env.example .env
php artisan key:generate
npm install
npm run build
php artisan serve
```

Open the URL printed by `php artisan serve`. For frontend development with hot reload, run `npm run dev` in a second terminal.

## MySQL setup

The application uses MySQL by default. Create a database named `ntc_computer_shop`, then update `.env` with the MySQL host, port, username, and password if they differ from the defaults:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ntc_computer_shop
DB_USERNAME=root
DB_PASSWORD=
```

Run the migrations after configuring MySQL:

```sh
php artisan migrate
```

The app is served by Laravel and requires PHP hosting; GitHub Pages static deployment is no longer used.

## Project structure

- `routes/web.php` maps `/` to the storefront controller.
- `app/Http/Controllers/StorefrontController.php` loads the catalog and prepares the category cards.
- `resources/views/storefront/` contains the Blade page and its sections.
- `resources/data/storefront-data.json` is the product/build catalog.
- `resources/js/storefront.js` and `resources/css/global.css` contain the storefront behavior and styles.
