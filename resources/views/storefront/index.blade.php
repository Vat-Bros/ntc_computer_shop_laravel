@extends('layouts.app')

@section('content')
    @include('storefront.partials.site-header')
    <main id="top">
        @include('storefront.partials.hero')
        @include('storefront.partials.accessories', ['categories' => $categories])
        @include('storefront.partials.why')
        @include('storefront.partials.visit')
    </main>
    @include('storefront.partials.product-views')
    @include('storefront.partials.site-footer')
@endsection
