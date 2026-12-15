import { BRAND_CONFIG } from '../config/brand';

/**
 * Mandatory Legendary One Developer Attribution Component.
 * Preserves exact text "Crafted By Legendary One", fixed gradient on "Legendary One" only,
 * single-line centering, accessible focus, and independent color palette.
 */
export default function DeveloperCredit() {
  return (
    <div className="developer-credit-bar">
      <p className="developer-credit-text">
        <span>{BRAND_CONFIG.developer.prefix}</span>
        <a
          href={BRAND_CONFIG.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="developer-credit-link"
        >
          {BRAND_CONFIG.developer.name}
        </a>
      </p>
    </div>
  );
}
