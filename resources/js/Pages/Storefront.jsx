import { Head } from '@inertiajs/react';
import { useEffect } from 'react';
import { initializeStorefront } from '../storefront.js';

export default function Storefront({ storefrontData, categories }) {
    useEffect(() => initializeStorefront(storefrontData), [storefrontData]);

    return (
        <>
            <Head title={storefrontData.T.km.title} />
            <header>
                <div className="wrap">
                    <a className="logo" href="#top">
                        NTC <b>COMPUTER</b>
                    </a>
                    <nav aria-label="Main navigation">
                        <a href="#pc" data-i="nav_pc"></a>
                        <a href="#acc" data-i="nav_accessories"></a>
                        <a href="#all" data-i="nav_all"></a>
                        <a href="#why" data-i="nav_why"></a>
                        <a href="#visit" data-i="nav_visit"></a>
                        <button className="lang" id="lang" type="button" aria-label="Language"></button>
                    </nav>
                </div>
            </header>
            <main id="top">
                <div className="wrap hero">
                    <div>
                        <h1 data-i="h1"></h1>
                        <p className="lead" data-i="lead"></p>
                        <div className="row">
                            <a className="btn" href="#pc" data-i="btn_see"></a>
                            <a className="btn alt" href="#visit" data-i="btn_visit"></a>
                        </div>
                    </div>
                    <div className="spec" id="pc">
                        <div className="tabs" role="tablist" aria-label="PC type">
                            <button role="tab" aria-selected="true" data-k="office" data-i="tab_office"></button>
                            <button role="tab" aria-selected="false" data-k="gaming">Gaming</button>
                            <button role="tab" aria-selected="false" data-k="editing" data-i="tab_editing"></button>
                        </div>
                        <div className="pcpic">
                            <img id="pcphoto" src="assets/pc-office.webp" alt="Desktop PC" />
                        </div>
                        <dl id="parts"></dl>
                        <div className="total">
                            <span data-i="total"></span>
                            <span id="tot"></span>
                        </div>
                        <a
                            id="pc-telegram"
                            className="btn"
                            href="https://t.me/ntc_computer"
                            target="_blank"
                            rel="noopener"
                            data-i="ask"
                        ></a>
                    </div>
                </div>
                <section id="acc">
                    <div className="wrap">
                        <h2 data-i="acc_h"></h2>
                        <p className="sub" data-i="acc_sub"></p>
                        <input className="search" id="q" type="search" autoComplete="off" />
                        <p className="nores" id="nores" hidden></p>
                        <div className="grid">
                            {categories.map((category) => (
                                <div className="item" key={category.nameKey}>
                                    <div className="pic">
                                        <img src={category.image} alt="" loading="lazy" />
                                    </div>
                                    <div className="info">
                                        <h3 data-i={category.nameKey}></h3>
                                        <p data-i={category.descriptionKey}></p>
                                        <span className="price">
                                            <span data-i="from"></span> ${category.price}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="cgrid" id="search-results" hidden></div>
                    </div>
                </section>
                <section id="why">
                    <div className="wrap">
                        <h2 data-i="why_h"></h2>
                        <p className="sub" data-i="why_sub"></p>
                        <div className="facts">
                            <div>
                                <h3 data-i="f1h"></h3>
                                <p data-i="f1p"></p>
                            </div>
                            <div>
                                <h3 data-i="f2h"></h3>
                                <p data-i="f2p"></p>
                            </div>
                            <div>
                                <h3 data-i="f3h"></h3>
                                <p data-i="f3p"></p>
                            </div>
                        </div>
                    </div>
                </section>
                <section id="visit">
                    <div className="wrap contact">
                        <div>
                            <h2 data-i="visit_h"></h2>
                            <p className="sub" data-i="visit_sub"></p>
                            <div className="row">
                                <a className="btn" href="tel:+85599556799">
                                    <svg viewBox="0 0 24 24">
                                        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                                    </svg>
                                    <span data-i="call"></span>
                                </a>
                                <a
                                    className="btn alt"
                                    id="visit-telegram"
                                    href="https://t.me/ntc_computer"
                                    target="_blank"
                                    rel="noopener"
                                >
                                    <svg viewBox="0 0 24 24">
                                        <path d="M21 4 3 11l5 2 2 6 3-4 5 4z" />
                                    </svg>
                                    Telegram
                                </a>
                                <a
                                    className="btn alt"
                                    href="https://www.facebook.com/people/NTC-Computer-%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%9F%E1%9E%B7%E1%9E%9A%E1%9E%9F%E1%9F%84%E1%9E%97%E1%9F%90%E1%9E%8E/100082955631178/"
                                    target="_blank"
                                    rel="noopener"
                                >
                                    <svg viewBox="0 0 24 24">
                                        <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
                                    </svg>
                                    Facebook
                                </a>
                            </div>
                        </div>
                        <div>
                            <p>
                                <span className="label" data-i="addr_l"></span>
                                <span data-i="addr"></span>
                            </p>
                            <p>
                                <span className="label" data-i="hours_l"></span>
                                <span data-i="hours"></span>
                            </p>
                            <p>
                                <span className="label" data-i="phone_l"></span>+855 99 556 799
                            </p>
                            <p>
                                <span className="label" data-i="pay_l"></span>
                                <span data-i="pay"></span>
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <div className="wrap" id="allview" hidden>
                <a id="back" href="#top" data-i="back"></a>
                <h2 data-i="all_h"></h2>
                <input className="search" id="all-q" type="search" autoComplete="off" />
                <p className="nores" id="all-nores" data-i="nores" hidden></p>
                <div id="alllist"></div>
            </div>
            <div className="wrap" id="catview" hidden>
                <a id="cback" href="#acc" data-i="back"></a>
                <h2 id="cath"></h2>
                <div className="cgrid" id="catlist"></div>
            </div>
            <div className="ov" id="ov" hidden>
                <div className="box" role="dialog" aria-modal="true" id="box"></div>
            </div>
            <footer>
                <div className="wrap">
                    <span data-i="foot"></span>
                </div>
            </footer>
        </>
    );
}
