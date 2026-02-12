import { useMemo } from 'react';

import { useFindManyRecords } from '@/object-record/hooks/useFindManyRecords';

export type StageCount = {
  stage: string;
  count: number;
};

export type DealStatusCount = {
  status: string;
  count: number;
};

export type SourceChannelCount = {
  channel: string;
  count: number;
};

export const useDealMetrics = () => {
  const { records: opportunities, loading } = useFindManyRecords({
    objectNameSingular: 'opportunity',
    recordGqlFields: {
      id: true,
      name: true,
      stage: true,
      amount: true,
      createdAt: true,
      closeDate: true,
    },
    limit: 2000,
  });

  const stageBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const opp of opportunities) {
      const stage = (opp as any).stage ?? 'Unknown';
      counts.set(stage, (counts.get(stage) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([stage, count]) => ({ stage, count }))
      .sort((a, b) => b.count - a.count);
  }, [opportunities]);

  const dealStatusBreakdown = useMemo(() => {
    const counts = { Won: 0, Lost: 0, Open: 0 };
    for (const opp of opportunities) {
      const stage = ((opp as any).stage ?? '').toLowerCase();
      if (stage.includes('won') || stage === 'won') {
        counts.Won++;
      } else if (stage.includes('lost') || stage === 'lost') {
        counts.Lost++;
      } else {
        counts.Open++;
      }
    }
    return [
      { status: 'Won', count: counts.Won },
      { status: 'Lost', count: counts.Lost },
      { status: 'Open', count: counts.Open },
    ];
  }, [opportunities]);

  const sourceChannelBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const opp of opportunities) {
      const channel = (opp as any).sourceChannel ?? 'Unknown';
      counts.set(channel, (counts.get(channel) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([channel, count]) => ({ channel, count }))
      .sort((a, b) => b.count - a.count);
  }, [opportunities]);

  const totalDeals = opportunities.length;

  return {
    opportunities,
    stageBreakdown,
    dealStatusBreakdown,
    sourceChannelBreakdown,
    totalDeals,
    loading,
  };
};
