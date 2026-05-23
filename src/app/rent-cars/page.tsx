import RentCarsClient from './RentCarsClient';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

interface PageProps {
  searchParams: {
    category?: string;
  };
}

export default function RentCarsPage({ searchParams }: PageProps) {
  const categoryParam = searchParams?.category || null;

  return <RentCarsClient categoryParam={categoryParam} />;
}
