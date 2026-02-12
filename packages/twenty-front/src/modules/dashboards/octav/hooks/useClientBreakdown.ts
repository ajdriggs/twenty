import { useMemo } from 'react';

import { useFindManyRecords } from '@/object-record/hooks/useFindManyRecords';

export type ClientBreakdownItem = {
  label: string;
  count: number;
};

export const useClientBreakdown = () => {
  const { records: companies, loading } = useFindManyRecords({
    objectNameSingular: 'company',
    recordGqlFields: {
      id: true,
      clientType: true,
      clientCategory: true,
    },
    limit: 5000,
  });

  const clientTypeBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const company of companies) {
      const type = (company as any).clientType ?? 'Unset';
      counts.set(type, (counts.get(type) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count);
  }, [companies]);

  const clientCategoryBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const company of companies) {
      const cat = (company as any).clientCategory ?? 'Unset';
      counts.set(cat, (counts.get(cat) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count);
  }, [companies]);

  return {
    clientTypeBreakdown,
    clientCategoryBreakdown,
    totalCompanies: companies.length,
    loading,
  };
};
