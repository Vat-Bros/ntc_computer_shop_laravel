import { useState } from 'react';
import { PHONE_NUMBER, telegramLink } from '../../lib/storefront';
import type { Language, Product, Translations } from '../../types/storefront';

function productVariant(product: Product, photo: string) {
    if (!product.variants) return undefined;
    const photos = product.gallery ?? [product.image];
    const index = photos.indexOf(photo);
    return product.variants[index >= 0 ? index : 0];
}

interface ProductCardProps {
    product: Product;
    categoryIndex: number;
    lang: Language;
    tier?: number;
    translations: Translations;
}

export default function ProductCard({ product, categoryIndex, lang, tier, translations: t }: ProductCardProps) {
    const photos = product.gallery?.length ? product.gallery : [product.image];
    const [photo, setPhoto] = useState(photos.includes(product.image) ? product.image : photos[0]);
    const [lightbox, setLightbox] = useState(false);
    const name = lang === 'km' && product.nameKh ? product.nameKh : product.name ?? '';
    const description = lang === 'km' ? product.descKh ?? '' : product.descEn ?? '';
    const variant = productVariant(product, photo);
    const price = variant?.price ?? product.price ?? 0;
    const code = variant?.sku ?? product.sku ?? '';
    const isRepair = categoryIndex === 8;
    const condition = isRepair ? undefined : variant?.condition ?? product.condition ?? 'new';
    const specs = product.specs ?? [];
    const message = [
        `Model: ${name}`,
        `Code: ${code}`,
        condition ? `Condition: ${condition}` : '',
        `Details: ${description}`,
        `Specifications: ${specs.join(', ')}`,
        `Price: $${price}`,
        'Photos:',
        photo,
    ].filter(Boolean).join('\n');

    return (
        <>
            <article className="pcard">
                <div className="pic">
                    {tier !== undefined && <span className="tier">{t[`t${tier}`]}</span>}
                    <div className="product-gallery">
                        <img
                            className="gallery-main"
                            src={photo}
                            alt={name}
                            loading="lazy"
                            role="button"
                            tabIndex={0}
                            onClick={() => setLightbox(true)}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter' || event.key === ' ') {
                                    event.preventDefault();
                                    setLightbox(true);
                                }
                            }}
                        />
                        <div className="gallery-thumbs">
                            {photos.map((image, index) => (
                                <button
                                    type="button"
                                    className={`gallery-thumb${image === photo ? ' active' : ''}`}
                                    key={`${image}-${index}`}
                                    aria-label={`View image ${index + 1}`}
                                    onClick={() => setPhoto(image)}
                                >
                                    <img src={image} alt="" loading="lazy" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="pbody">
                    <h3 data-name={product.name ?? name}>
                        {name}
                        {code && <span className={`product-code${condition ? ` ${condition}` : ''}`}>{code}</span>}
                        {condition && (
                            <span className={`product-condition ${condition}`}>
                                {condition === 'second-hand' ? t.condition_second_hand : t.condition_new}
                            </span>
                        )}
                    </h3>
                    <p>{description}</p>
                    <ul>{specs.map((spec, index) => <li key={`${spec}-${index}`}>{spec}</li>)}</ul>
                    <div className="pfoot">
                        <strong>${price}</strong>
                        <span>{isRepair ? t.warr2 : t.warr}</span>
                    </div>
                    <div className="row">
                        <a className="btn" href={telegramLink(message)} target="_blank" rel="noopener">{t.ask}</a>
                        <a className="btn alt" href={`tel:${PHONE_NUMBER}`}>{t.call}</a>
                    </div>
                </div>
            </article>
            {lightbox && (
                <div className="image-lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(false)}>
                    <button type="button" className="image-lightbox-close" aria-label="Close" onClick={() => setLightbox(false)}>×</button>
                    <button
                        type="button"
                        className="image-lightbox-prev"
                        aria-label="Previous image"
                        onClick={(event) => {
                            event.stopPropagation();
                            const index = photos.indexOf(photo);
                            setPhoto(photos[(index - 1 + photos.length) % photos.length]);
                        }}
                    >‹</button>
                    <img className="image-lightbox-main" src={photo} alt={name} onClick={(event) => event.stopPropagation()} />
                    <button
                        type="button"
                        className="image-lightbox-next"
                        aria-label="Next image"
                        onClick={(event) => {
                            event.stopPropagation();
                            const index = photos.indexOf(photo);
                            setPhoto(photos[(index + 1) % photos.length]);
                        }}
                    >›</button>
                </div>
            )}
        </>
    );
}
