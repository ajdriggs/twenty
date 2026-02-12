import { useMemo } from 'react';

import { useFindManyRecords } from '@/object-record/hooks/useFindManyRecords';

export type CryptoKPIData = {
  totalDeals: number;
  totalMRR: number;
  totalARR: number;
  totalWalletCount: number;
  avgDealSize: number;
  wonDeals: number;
  lostDeals: number;
  winRate: number;
};

export const useCryptoKPIs = () => {
  const { records: opportunities, loading } = useFindManyRecords({
    objectNameSingular: 'opportunity',
    recordGqlFields: {
      id: true,
      amount: true,
      stage: true,
      mrr: true,
      arr: true,
      walletCount: true,
    },
    limit: 2000,
  });

  const kpis = useMemo((): CryptoKPIData => {
    let totalMRR = 0;
    let totalARR = 0;
    let totalWalletCount = 0;
    let totalAmount = 0;
    let wonDeals = 0;
    let lostDeals = 0;

    for (const opp of opportunities) {
      const record = opp as any;
      const stage = (record.stage ?? '').toLowerCase();

      // Currency fields use amountMicros (dollars * 1,000,000)
      if (record.mrr?.amountMicros) {
        totalMRR += record.mrr.amountMicros / 1_000_000;
      }
      if (record.arr?.amountMicros) {
        totalARR += record.arr.amountMicros / 1_000_000;
      }
      if (record.walletCount) {
        totalWalletCount += record.walletCount;
      }
      if (record.amount?.amountMicros) {
        totalAmount += record.amount.amountMicros / 1_000_000;
      }

      if (stage.includes('won') || stage === 'won') wonDeals++;
      if (stage.includes('lost') || stage === 'lost') lostDeals++;
    }

    const totalDeals = opportunities.length;
    const closedDeals = wonDeals + lostDeals;

    return {
      totalDeals,
      totalMRR,
      totalARR,
      totalWalletCount,
      avgDealSize: totalDeals > 0 ? totalAmount / totalDeals : 0,
      wonDeals,
      lostDeals,
      winRate: closedDeals > 0 ? (wonDeals / closedDeals) * 100 : 0,
    };
  }, [opportunities]);

  return { kpis, loading };
};
