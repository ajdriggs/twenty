import styled from '@emotion/styled';

import { useCryptoKPIs } from '../hooks/useCryptoKPIs';

const StyledGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: ${({ theme }) => theme.spacing(3)};
`;

const StyledKPICard = styled.div`
  background: ${({ theme }) => theme.background.tertiary};
  border-radius: ${({ theme }) => theme.border.radius.sm};
  padding: ${({ theme }) => theme.spacing(3)};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1)};
`;

const StyledKPIValue = styled.div`
  font-family: 'Geist Mono', 'DM Mono', monospace;
  font-size: ${({ theme }) => theme.font.size.xl};
  font-weight: 700;
  color: ${({ theme }) => theme.font.color.primary};
`;

const StyledKPILabel = styled.div`
  font-size: ${({ theme }) => theme.font.size.xs};
  color: ${({ theme }) => theme.font.color.tertiary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const StyledAccentValue = styled(StyledKPIValue)`
  color: ${({ theme }) => theme.color.blue};
`;

const formatCurrency = (value: number): string => {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toFixed(0)}`;
};

const formatNumber = (value: number): string => {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toFixed(0);
};

export const CryptoKPICards = () => {
  const { kpis, loading } = useCryptoKPIs();

  if (loading) {
    return (
      <StyledGrid>
        {Array.from({ length: 6 }).map((_, i) => (
          <StyledKPICard key={i}>
            <StyledKPILabel>Loading...</StyledKPILabel>
            <StyledKPIValue>--</StyledKPIValue>
          </StyledKPICard>
        ))}
      </StyledGrid>
    );
  }

  return (
    <StyledGrid>
      <StyledKPICard>
        <StyledKPILabel>Total Deals</StyledKPILabel>
        <StyledAccentValue>{formatNumber(kpis.totalDeals)}</StyledAccentValue>
      </StyledKPICard>
      <StyledKPICard>
        <StyledKPILabel>MRR</StyledKPILabel>
        <StyledKPIValue>{formatCurrency(kpis.totalMRR)}</StyledKPIValue>
      </StyledKPICard>
      <StyledKPICard>
        <StyledKPILabel>ARR</StyledKPILabel>
        <StyledKPIValue>{formatCurrency(kpis.totalARR)}</StyledKPIValue>
      </StyledKPICard>
      <StyledKPICard>
        <StyledKPILabel>Avg Deal Size</StyledKPILabel>
        <StyledKPIValue>{formatCurrency(kpis.avgDealSize)}</StyledKPIValue>
      </StyledKPICard>
      <StyledKPICard>
        <StyledKPILabel>Wallets</StyledKPILabel>
        <StyledKPIValue>{formatNumber(kpis.totalWalletCount)}</StyledKPIValue>
      </StyledKPICard>
      <StyledKPICard>
        <StyledKPILabel>Win Rate</StyledKPILabel>
        <StyledAccentValue>{kpis.winRate.toFixed(1)}%</StyledAccentValue>
      </StyledKPICard>
    </StyledGrid>
  );
};
