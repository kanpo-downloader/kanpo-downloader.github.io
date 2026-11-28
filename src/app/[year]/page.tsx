import type { Metadata } from 'next';
import KanpoList from '../kanpo-list';
import { availableYears } from '../years';

interface Props {
  params: { year: string };
}

export const dynamicParams = false;

// The site is a static export, so every year page must exist at build time.
// Next year is generated too, so that the site keeps working after New Year without a redeploy.
// (Until then the client falls back to the latest year.)
export function generateStaticParams() {
  return availableYears(new Date().getFullYear() + 1).map((year) => ({ year: String(year) }));
}

export function generateMetadata({ params }: Props): Metadata {
  const title = `${params.year}年の官報 | 官報ダウンローダー`;
  return {
    title,
    alternates: { canonical: `/${params.year}/` },
    openGraph: { title, url: `/${params.year}/` },
  };
}

export default function YearPage({ params }: Props) {
  const year = parseInt(params.year, 10);
  return <KanpoList key={year} year={year} />;
}
