import { PHONE_NUMBER, telegramLink } from '../../lib/storefront';
import type { Translations } from '../../types/storefront';

export function WhyChooseUs({ translations: t }: { translations: Translations }) {
    return (
        <section id="why">
            <div className="wrap">
                <h2>{t.why_h}</h2>
                <p className="sub">{t.why_sub}</p>
                <div className="facts">
                    <div><h3>{t.f1h}</h3><p>{t.f1p}</p></div>
                    <div><h3>{t.f2h}</h3><p>{t.f2p}</p></div>
                    <div><h3>{t.f3h}</h3><p>{t.f3p}</p></div>
                </div>
            </div>
        </section>
    );
}

export function ContactSection({ translations: t }: { translations: Translations }) {
    return (
        <section id="visit">
            <div className="wrap contact">
                <div>
                    <h2>{t.visit_h}</h2>
                    <p className="sub">{t.visit_sub}</p>
                    <div className="row">
                        <a className="btn" href={`tel:${PHONE_NUMBER}`}>{t.call}</a>
                        <a className="btn alt" href={telegramLink(t.visit_telegram_message)} target="_blank" rel="noopener">Telegram</a>
                        <a
                            className="btn alt"
                            href="https://www.facebook.com/people/NTC-Computer-%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%9F%E1%9E%B7%E1%9E%9A%E1%9E%9F%E1%9F%84%E1%9E%97%E1%9F%90%E1%9E%8E/100082955631178/"
                            target="_blank"
                            rel="noopener"
                        >Facebook</a>
                    </div>
                </div>
                <div>
                    <p><span className="label">{t.addr_l}</span>{t.addr}</p>
                    <p><span className="label">{t.hours_l}</span>{t.hours}</p>
                    <p><span className="label">{t.phone_l}</span>+855 99 556 799</p>
                    <p><span className="label">{t.pay_l}</span>{t.pay}</p>
                </div>
            </div>
        </section>
    );
}
