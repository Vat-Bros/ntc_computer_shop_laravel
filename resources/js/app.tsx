import { createRoot } from 'react-dom/client';
import Storefront from './Pages/Storefront';
import type { StorefrontProps } from './types/storefront';

const appElement = document.getElementById('app');
const appDataElement = document.getElementById('app-data');

if (!appElement || !appDataElement) {
    throw new Error('The storefront application root or data is missing.');
}

const appData = JSON.parse(appDataElement.textContent ?? '') as StorefrontProps;

createRoot(appElement).render(<Storefront {...appData} />);
