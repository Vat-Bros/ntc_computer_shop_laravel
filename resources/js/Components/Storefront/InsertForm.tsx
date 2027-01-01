import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { InsertCategory, Language } from '../../types/storefront';

interface InsertFormData {
    product_category_id: string;
    name_en: string;
    name_km: string;
    description_en: string;
    description_km: string;
    specifications: string;
    sku: string;
    price: string;
    image: File | null;
    condition: string;
}

interface InsertProps {
    categories: InsertCategory[];
    language: Language;
    onCancel: () => void;
    onProductSaved: () => Promise<void>;
}

function emptyFormData(): InsertFormData {
    return {
        product_category_id: '',
        name_en: '',
        name_km: '',
        description_en: '',
        description_km: '',
        specifications: '',
        sku: '',
        price: '',
        image: null,
        condition: 'new',
    };
}

export default function InsertForm({ categories, language, onCancel, onProductSaved }: InsertProps) {
    const [data, setData] = useState<InsertFormData>(emptyFormData);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [processing, setProcessing] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [requestError, setRequestError] = useState('');
    const fileInput = useRef<HTMLInputElement>(null);

    const text = {
        en: {
            back: 'Back to storefront',
            eyebrow: 'Catalog management',
            heading: 'Add a new product',
            intro: 'Enter the product details below to publish a new item to the storefront catalog.',
            details: 'Product details',
            detailsSub: 'Basic information and category.',
            category: 'Category',
            selectCategory: 'Select category',
            productName: 'Product name',
            inventory: 'Inventory',
            inventorySub: 'Pricing, identification, and condition.',
            sku: 'SKU',
            optional: 'Optional',
            price: 'Price',
            image: 'Product image',
            condition: 'Condition',
            new: 'New',
            secondHand: 'Second-hand',
            description: 'Description',
            descriptionSub: 'Optional bilingual product details.',
            specifications: 'Specifications',
            specificationsSub: 'Enter one specification per line.',
            specificationsPlaceholder: '16GB DDR4\n3200MHz\nLow-Profile RGB',
            english: 'English',
            khmer: 'Khmer',
            descriptionPlaceholder: 'Write a clear product description...',
            kmDescriptionPlaceholder: 'សរសេរពិពណ៌នាផលិតផល...',
            cancel: 'Cancel',
            insert: 'Insert product',
            inserting: 'Adding product...',
            insertSuccess: 'Product added successfully.',
            refreshError: 'The product was saved, but the storefront could not be refreshed.',
            requestError: 'The product could not be saved. Please try again.',
        },
        km: {
            back: 'ត្រឡប់ទៅទំព័រទំនិញ',
            eyebrow: 'គ្រប់គ្រងកាតាឡុក',
            heading: 'បញ្ចូលផលិតផលថ្មី',
            intro: 'បំពេញព័ត៌មានផលិតផលខាងក្រោម ដើម្បីបញ្ជូលទំនិញថ្មីទៅក្នុងហាង។',
            details: 'ព័ត៌មានផលិតផល',
            detailsSub: 'ព័ត៌មានមូលដ្ឋាន និងប្រភេទ។',
            category: 'ប្រភេទ',
            selectCategory: 'ជ្រើសរើសប្រភេទ',
            productName: 'ឈ្មោះផលិតផល',
            inventory: 'ស្តុក និងតម្លៃ',
            inventorySub: 'តម្លៃ លេខកូដ និងស្ថានភាព។',
            sku: 'SKU',
            optional: 'ស្រេចចិត្ត',
            price: 'តម្លៃ',
            image: 'រូបភាពផលិតផល',
            condition: 'ស្ថានភាព',
            new: 'ថ្មី',
            secondHand: 'មួយទឹក',
            description: 'ការពិពណ៌នា',
            descriptionSub: 'ព័ត៌មានផលិតផលជាភាសាពីរ។',
            specifications: 'លក្ខណៈសម្គាល់',
            specificationsSub: 'បញ្ចូលមួយលក្ខណៈក្នុងមួយជួរ។',
            specificationsPlaceholder: '16GB DDR4\n3200MHz\nLow-Profile RGB',
            english: 'អង់គ្លេស',
            khmer: 'ខ្មែរ',
            descriptionPlaceholder: 'Write a clear product description...',
            kmDescriptionPlaceholder: 'សរសេរពិពណ៌នាផលិតផល...',
            cancel: 'បោះបង់',
            insert: 'បញ្ចូលផលិតផល',
            inserting: 'កំពុងបញ្ចូល...',
            insertSuccess: 'បានបញ្ចូលផលិតផលដោយជោគជ័យ។',
            refreshError: 'បានរក្សាទុកផលិតផល ប៉ុន្តែមិនអាចធ្វើបច្ចុប្បន្នភាពហាងបានទេ។',
            requestError: 'មិនអាចរក្សាទុកផលិតផលបានទេ។ សូមព្យាយាមម្ដងទៀត។',
        },
    }[language];

    function updateField<Key extends keyof InsertFormData>(key: Key, value: InsertFormData[Key]) {
        setData((current) => ({ ...current, [key]: value }));
    }

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setProcessing(true);
        setErrors({});
        setSuccessMessage('');
        setRequestError('');

        try {
            const csrfToken = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content;
            if (!csrfToken) {
                throw new Error('The security token is missing. Refresh the page and try again.');
            }

            const formData = new FormData();
            for (const key of Object.keys(data) as (keyof InsertFormData)[]) {
                const value = data[key];
                if (value !== null) formData.append(key, value);
            }

            const response = await fetch('/', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'X-CSRF-TOKEN': csrfToken,
                },
                credentials: 'same-origin',
                body: formData,
            });

            if (response.status === 422) {
                const result = await response.json() as { errors?: Record<string, string[]> };
                const validationErrors = Object.fromEntries(
                    Object.entries(result.errors ?? {}).map(([key, messages]) => [key, messages[0] ?? 'Invalid value.']),
                );
                setErrors(validationErrors);
                if (Object.keys(validationErrors).length === 0) {
                    setRequestError(text.requestError);
                }
                return;
            }

            if (!response.ok) {
                throw new Error(`The product could not be saved (HTTP ${response.status}).`);
            }

            setData(emptyFormData());
            if (fileInput.current) fileInput.current.value = '';
            setSuccessMessage(text.insertSuccess);

            try {
                await onProductSaved();
            } catch {
                setRequestError(text.refreshError);
            }
        } catch (error) {
            setRequestError(error instanceof Error ? error.message : text.requestError);
        } finally {
            setProcessing(false);
        }
    }

    return (
        <>
            <header>
                <div className="wrap">
                    <button className="logo" type="button" onClick={onCancel}>
                        NTC <b>COMPUTER</b>
                    </button>
                    <button className="insert-back" type="button" onClick={onCancel}>
                        {text.back}
                    </button>
                </div>
            </header>
            <main className="insert-page" id="insertPageTop">
                <div className="wrap insert-layout">
                    <aside className="insert-heading">
                        <p className="insert-eyebrow">{text.eyebrow}</p>
                        <h1>{text.heading}</h1>
                        <p>{text.intro}</p>
                    </aside>
                    <form className="insert-card" onSubmit={submit}>
                        {(successMessage || requestError) && (
                            <p className={requestError ? 'form-message form-message-error' : 'form-message'} role={requestError ? 'alert' : 'status'}>
                                {requestError || successMessage}
                            </p>
                        )}
                        <section className="form-section">
                            <div className="form-section-heading">
                                <span>1</span>
                                <div>
                                    <h2>{text.details}</h2>
                                    <p>{text.detailsSub}</p>
                                </div>
                            </div>
                            <div className="form-grid">
                                <div className="field field-full">
                                    <label htmlFor="product_category_id">{text.category}</label>
                                    <select
                                        id="product_category_id"
                                        value={data.product_category_id}
                                        onChange={(event) => updateField('product_category_id', event.target.value)}
                                        required
                                    >
                                        <option value="">{text.selectCategory}</option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.product_category_id && <p className="field-error">{errors.product_category_id}</p>}
                                </div>
                                <div className="field">
                                    <label htmlFor="name_en">{text.productName} <span>{text.english}</span></label>
                                    <input
                                        id="name_en"
                                        value={data.name_en}
                                        onChange={(event) => updateField('name_en', event.target.value)}
                                        placeholder="Mechanical keyboard"
                                        required
                                    />
                                    {errors.name_en && <p className="field-error">{errors.name_en}</p>}
                                </div>
                                <div className="field">
                                    <label htmlFor="name_km">{text.productName} <span>{text.khmer}</span></label>
                                    <input
                                        id="name_km"
                                        value={data.name_km}
                                        onChange={(event) => updateField('name_km', event.target.value)}
                                        placeholder="ឈ្មោះផលិតផល"
                                    />
                                    {errors.name_km && <p className="field-error">{errors.name_km}</p>}
                                </div>
                            </div>
                        </section>

                        <section className="form-section">
                            <div className="form-section-heading">
                                <span>2</span>
                                <div>
                                    <h2>{text.inventory}</h2>
                                    <p>{text.inventorySub}</p>
                                </div>
                            </div>
                            <div className="form-grid">
                                <div className="field">
                                    <label htmlFor="sku">{text.sku} <span>{text.optional}</span></label>
                                    <input
                                        id="sku"
                                        value={data.sku}
                                        onChange={(event) => updateField('sku', event.target.value)}
                                        placeholder="NTC-001"
                                    />
                                    {errors.sku && <p className="field-error">{errors.sku}</p>}
                                </div>
                                <div className="field">
                                    <label htmlFor="price">{text.price} <span>USD</span></label>
                                    <input
                                        id="price"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.price}
                                        onChange={(event) => updateField('price', event.target.value)}
                                        placeholder="0.00"
                                        required
                                    />
                                    {errors.price && <p className="field-error">{errors.price}</p>}
                                </div>
                                <div className="field">
                                    <label htmlFor="image">{text.image}</label>
                                    <input
                                        id="image"
                                        className="file-input"
                                        type="file"
                                        ref={fileInput}
                                        accept="image/jpeg,image/png,image/webp"
                                        onChange={(event) => updateField('image', event.target.files?.[0] ?? null)}
                                        required
                                    />
                                    {data.image && (
                                        <p className="file-name">{data.image.name}</p>
                                    )}
                                    {errors.image && <p className="field-error">{errors.image}</p>}
                                </div>
                                <div className="field">
                                    <label htmlFor="condition">{text.condition}</label>
                                    <select
                                        id="condition"
                                        value={data.condition}
                                        onChange={(event) => updateField('condition', event.target.value)}
                                    >
                                        <option value="new">{text.new}</option>
                                        <option value="second-hand">{text.secondHand}</option>
                                    </select>
                                    {errors.condition && <p className="field-error">{errors.condition}</p>}
                                </div>
                            </div>
                        </section>

                        <section className="form-section">
                            <div className="form-section-heading">
                                <span>3</span>
                                <div>
                                    <h2>{text.description}</h2>
                                    <p>{text.descriptionSub}</p>
                                </div>
                            </div>
                            <div className="form-grid">
                                <div className="field">
                                    <label htmlFor="description_en">{text.english}</label>
                                    <textarea
                                        id="description_en"
                                        value={data.description_en}
                                        onChange={(event) => updateField('description_en', event.target.value)}
                                        placeholder={text.descriptionPlaceholder}
                                    />
                                    {errors.description_en && <p className="field-error">{errors.description_en}</p>}
                                </div>
                                <div className="field">
                                    <label htmlFor="description_km">{text.khmer}</label>
                                    <textarea
                                        id="description_km"
                                        value={data.description_km}
                                        onChange={(event) => updateField('description_km', event.target.value)}
                                        placeholder={text.kmDescriptionPlaceholder}
                                    />
                                    {errors.description_km && <p className="field-error">{errors.description_km}</p>}
                                </div>
                            </div>
                        </section>

                        <section className="form-section">
                            <div className="form-section-heading">
                                <span>4</span>
                                <div>
                                    <h2>{text.specifications}</h2>
                                    <p>{text.specificationsSub}</p>
                                </div>
                            </div>
                            <div className="field field-full">
                                <label htmlFor="specifications">{text.specifications}</label>
                                <textarea
                                    id="specifications"
                                    value={data.specifications}
                                    onChange={(event) => updateField('specifications', event.target.value)}
                                    placeholder={text.specificationsPlaceholder}
                                />
                                {errors.specifications && <p className="field-error">{errors.specifications}</p>}
                            </div>
                        </section>

                        <div className="form-actions">
                            <button className="insert-cancel" type="button" onClick={onCancel}>{text.cancel}</button>
                            <button type="submit" className="btn insert-submit" disabled={processing}>
                                {processing ? text.inserting : text.insert}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </>
    );
}
