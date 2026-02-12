import styled from '@emotion/styled';

import { useDealMetrics } from '../hooks/useDealMetrics';

import { DashboardCard } from './DashboardCard';

const StyledBarContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
  flex: 1;
  overflow-y: auto;
`;

const StyledBarRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
`;

const StyledLabel = styled.div`
  font-size: ${({ theme }) => theme.font.size.xs};
  color: ${({ theme }) => theme.font.color.secondary};
  min-width: 140px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const StyledBarTrack = styled.div`
  flex: 1;
  height: 20px;
  background: ${({ theme }) => theme.background.tertiary};
  border-radius: ${({ theme }) => theme.border.radius.xs};
  overflow: hidden;
`;

const StyledBarFill = styled.div<{ widthPercent: number }>`
  height: 100%;
  width: ${({ widthPercent }) => widthPercent}%;
  background: ${({ theme }) => theme.accent.primary};
  border-radius: ${({ theme }) => theme.border.radius.xs};
  transition: width 0.3s ease;
`;

const StyledCount = styled.div`
  font-family: 'Geist Mono', 'DM Mono', monospace;
  font-size: ${({ theme }) => theme.font.size.xs};
  color: ${({ theme }) => theme.font.color.tertiary};
  min-width: 32px;
  text-align: right;
`;

export const DealFlowWidget = () => {
  const { stageBreakdown, loading } = useDealMetrics();

  const maxCount = Math.max(...stageBreakdown.map((s) => s.count), 1);

  return (
    <DashboardCard title="Pipeline Funnel" loading={loading}>
      <StyledBarContainer>
        {stageBreakdown.map((item) => (
          <StyledBarRow key={item.stage}>
            <StyledLabel title={item.stage}>{item.stage}</StyledLabel>
            <StyledBarTrack>
              <StyledBarFill
                widthPercent={(item.count / maxCount) * 100}
              />
            </StyledBarTrack>
            <StyledCount>{item.count}</StyledCount>
          </StyledBarRow>
        ))}
      </StyledBarContainer>
    </DashboardCard>
  );
};
