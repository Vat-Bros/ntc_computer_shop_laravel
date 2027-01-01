<!doctype html>
<html lang="km">
<head>
    <meta charset="utf-8">
    <title>NTC COMPUTER – កុំព្យូទ័រ PC និង Accessories</title>
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="description" content="NTC Computer sells desktop PCs, accessories, and repair services in Banteay Meanchey Province.">
    <meta name="theme-color" content="#14213d">
    <link rel="canonical" href="{{ url('/') }}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="NTC Computer - PC and Accessories">
    <meta property="og:description" content="Desktop PCs, accessories, and repair services in Banteay Meanchey Province.">
    <meta property="og:url" content="{{ url('/') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;800&family=Noto+Sans+Khmer:wght@400;600;800&display=swap" rel="stylesheet">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    @viteReactRefresh
    @vite(['resources/css/global.css', 'resources/js/app.tsx'])
</head>
<body>
    <div id="app"></div>
    <script id="app-data" type="application/json">@json($appData)</script>
</body>
</html>
