import { telegramLink } from '../../lib/storefront';
import type { Translations } from '../../types/storefront';

interface PcBuildPanelProps {
    buildKey: string;
    builds: Record<string, Record<string, string | number>>;
    translations: Translations;
    onBuildChange: (key: string) => void;
    assetBaseUrl: string;
}

export default function PcBuildPanel({
    buildKey,
    builds,
    translations: t,
    onBuildChange,
    assetBaseUrl,
}: PcBuildPanelProps) {
    const build = builds[buildKey] ?? {};
    const parts = Object.entries(build).filter(([key]) => key !== 't');
    const name = buildKey === 'office' ? 'Office PC' : buildKey === 'gaming' ? 'Gaming PC' : 'Editing PC';
    const photo = `assets/pc-${buildKey}.webp`;
    const specs = parts.map(([key, value]) => `${key}: ${value === '@' ? t.igpu : value}`).join('\n');
    const message = [
        `Model: ${name}`,
        `Details:\n${specs}`,
        `Price: $${build.t ?? 0}`,
        `Photo:\n${new URL(photo, assetBaseUrl).href}`,
    ].join('\n');

    return (
        <div className="spec" id="pc">
            <div className="tabs" role="tablist" aria-label="PC type">
                {(['office', 'gaming', 'editing'] as const).map((key) => (
                    <button
                        type="button"
                        role="tab"
                        aria-selected={buildKey === key}
                        key={key}
                        onClick={() => onBuildChange(key)}
                    >
                        {key === 'office' ? t.tab_office : key === 'gaming' ? 'Gaming' : t.tab_editing}
                    </button>
                ))}
            </div>
            <div className="pcpic"><img src={photo} alt={`${name} desktop PC`} /></div>
            <dl>
                {parts.map(([key, value]) => (
                    <div key={key}><dt>{key}</dt><dd>{value === '@' ? t.igpu : value}</dd></div>
                ))}
            </dl>
            <div className="total"><span>{t.total}</span><span>${build.t ?? 0}</span></div>
            <a className="btn" href={telegramLink(message)} target="_blank" rel="noopener">{t.ask}</a>
        </div>
    );
}
