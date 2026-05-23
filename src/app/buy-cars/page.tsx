import BuyCarsClient from './BuyCarsClient';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

interface PageProps {
  searchParams: {
    category?: string;
  };
}

export default function BuyCarsPage({ searchParams }: PageProps) {
  const categoryParam = searchParams?.category || null;

  return <BuyCarsClient categoryParam={categoryParam} />;
}
