import { DEFAULT_CURRENCY } from './constants';

const formatterCache = new Map<string, Intl.NumberFormat>();

function getFormatter(currency: string, locale: string): Intl.NumberFormat {
  const key = `${locale}:${currency}`;
  const cached = formatterCache.get(key);
  if (cached) return cached;

  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  formatterCache.set(key, formatter);
  return formatter;
}

/**
 * Formats a numeric amount into a localized currency string.
 */
export function formatCurrency(
  amount: number,
  currency: string = DEFAULT_CURRENCY,
  locale = 'en-US',
): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return getFormatter(currency, locale).format(safeAmount);
}

/**
 * Formats a lowercase API category slug into a display label.
 */
export function formatCategoryLabel(category: string): string {
  if (!category) return '';
  return category
    .split(/[\s-]+/)
    .map((word) => (word.length > 0 ? `${word[0]?.toUpperCase() ?? ''}${word.slice(1)}` : ''))
    .join(' ');
}
