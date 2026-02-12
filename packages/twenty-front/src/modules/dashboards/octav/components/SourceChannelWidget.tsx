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
  min-width: 100px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const StyledBarTrack = styled.div`
  flex: 1;
  height: 16px;
  background: ${({ theme }) => theme.background.tertiary};
  border-radius: ${({ theme }) => theme.border.radius.xs};
  overflow: hidden;
`;

const StyledBarFill = styled.div<{ widthPercent: number }>`
  height: 100%;
  width: ${({ widthPercent }) => widthPercent}%;
  background: ${({ theme }) => theme.accent.tertiary};
  border-radius: ${({ theme }) => theme.border.radius.xs};
  transition: width 0.3s ease;
`;

const StyledCount = styled.div`
  font-family: 'Geist Mono', 'DM Mono', monospace;
  font-size: ${({ theme }) => theme.font.size.xs};
  color: ${({ theme }) => theme.font.color.tertiary};
  min-width: 28px;
  text-align: right;
`;

export const SourceChannelWidget = () => {
  const { sourceChannelBreakdown, loading } = useDealMetrics();

  const maxCount = Math.max(
    ...sourceChannelBreakdown.map((s) => s.count),
    1,
  );

  return (
    <DashboardCard title="Source Channel" loading={loading}>
      <StyledBarContainer>
        {sourceChannelBreakdown.slice(0, 10).map((item) => (
          <StyledBarRow key={item.channel}>
            <StyledLabel title={item.channel}>{item.channel}</StyledLabel>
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
