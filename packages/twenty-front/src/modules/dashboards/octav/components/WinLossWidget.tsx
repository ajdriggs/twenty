import styled from '@emotion/styled';

import { useDealMetrics } from '../hooks/useDealMetrics';

import { DashboardCard } from './DashboardCard';

const StyledDonutContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(6)};
  flex: 1;
`;

const StyledSvgContainer = styled.div`
  width: 140px;
  height: 140px;
`;

const StyledLegend = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
`;

const StyledLegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
`;

const StyledLegendDot = styled.div<{ color: string }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ color }) => color};
`;

const StyledLegendLabel = styled.div`
  font-size: ${({ theme }) => theme.font.size.sm};
  color: ${({ theme }) => theme.font.color.secondary};
`;

const StyledLegendValue = styled.div`
  font-family: 'Geist Mono', 'DM Mono', monospace;
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: 700;
  color: ${({ theme }) => theme.font.color.primary};
  margin-left: auto;
  padding-left: ${({ theme }) => theme.spacing(3)};
`;

/* eslint-disable twenty/no-hardcoded-colors */
const COLORS = {
  Won: '#22c55e',
  Lost: '#ff1a45',
  Open: '#6366f1',
};

export const WinLossWidget = () => {
  const { dealStatusBreakdown, totalDeals, loading } = useDealMetrics();

  const total = totalDeals || 1;

  // SVG donut chart
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  const segments = dealStatusBreakdown.map((item) => {
    const pct = item.count / total;
    const dashArray = `${pct * circumference} ${circumference}`;
    const rotation = offset * 360;
    offset += pct;
    return {
      ...item,
      dashArray,
      rotation,
      color: COLORS[item.status as keyof typeof COLORS] ?? '#8c8c8c',
    };
  });

  return (
    <DashboardCard title="Win / Loss" loading={loading}>
      <StyledDonutContainer>
        <StyledSvgContainer>
          <svg viewBox="0 0 120 120" width="140" height="140">
            {segments.map((seg) => (
              <circle
                key={seg.status}
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="16"
                strokeDasharray={seg.dashArray}
                strokeDashoffset="0"
                transform={`rotate(${seg.rotation - 90} 60 60)`}
                strokeLinecap="butt"
              />
            ))}
          </svg>
        </StyledSvgContainer>
        <StyledLegend>
          {segments.map((seg) => (
            <StyledLegendItem key={seg.status}>
              <StyledLegendDot color={seg.color} />
              <StyledLegendLabel>{seg.status}</StyledLegendLabel>
              <StyledLegendValue>{seg.count}</StyledLegendValue>
            </StyledLegendItem>
          ))}
        </StyledLegend>
      </StyledDonutContainer>
    </DashboardCard>
  );
};
