import type demo from './demo.json';

export type Product = (typeof demo.products)[number];

const stars = [5, 4, 3, 2, 1] as const;

export const priceFormat = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
});
export const ratingFormat = new Intl.NumberFormat('pl-PL', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
export const countFormat = new Intl.NumberFormat('pl-PL');

export function getReviewSummary(counts: Product['reviewCounts']) {
  const total = stars.reduce((sum, rating) => sum + counts[rating], 0);
  const points = stars.reduce(
    (sum, rating) => sum + rating * counts[rating],
    0,
  );

  return {
    total,
    average: total ? points / total : null,
    distribution: stars.map((rating) => ({
      rating,
      share: total ? counts[rating] / total : 0,
    })),
  };
}
