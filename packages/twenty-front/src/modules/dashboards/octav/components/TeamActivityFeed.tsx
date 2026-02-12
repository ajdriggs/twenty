import styled from '@emotion/styled';

import { useActivityFeed } from '../hooks/useActivityFeed';

import { DashboardCard } from './DashboardCard';

const StyledFeedContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1)};
  flex: 1;
  overflow-y: auto;
  max-height: 400px;
`;

const StyledFeedItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing(2)};
  padding: ${({ theme }) => `${theme.spacing(2)} ${theme.spacing(1)}`};
  border-bottom: 1px solid ${({ theme }) => theme.border.color.light};

  &:last-of-type {
    border-bottom: none;
  }
`;

const StyledTypeBadge = styled.div<{ type: string }>`
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: ${({ theme }) => `${theme.spacing(0.5)} ${theme.spacing(1)}`};
  border-radius: ${({ theme }) => theme.border.radius.xs};
  background: ${({ theme }) => theme.background.tertiary};
  color: ${({ theme }) => theme.font.color.tertiary};
  white-space: nowrap;
  min-width: 40px;
  text-align: center;
`;

const StyledContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const StyledTitle = styled.div`
  font-size: ${({ theme }) => theme.font.size.sm};
  color: ${({ theme }) => theme.font.color.primary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const StyledTimestamp = styled.div`
  font-size: ${({ theme }) => theme.font.size.xxs};
  color: ${({ theme }) => theme.font.color.light};
  font-family: 'Geist Mono', 'DM Mono', monospace;
`;

const formatRelativeTime = (dateStr: string): string => {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diff = now - then;
  const mins = Math.floor(diff / 60_000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
};

export const TeamActivityFeed = () => {
  const { feed, loading } = useActivityFeed(50);

  return (
    <DashboardCard title="Recent Activity" loading={loading}>
      <StyledFeedContainer>
        {feed.map((item) => (
          <StyledFeedItem key={item.id}>
            <StyledTypeBadge type={item.type}>
              {item.activityType}
            </StyledTypeBadge>
            <StyledContent>
              <StyledTitle>{item.title}</StyledTitle>
            </StyledContent>
            <StyledTimestamp>
              {formatRelativeTime(item.createdAt)}
            </StyledTimestamp>
          </StyledFeedItem>
        ))}
        {!loading && feed.length === 0 && (
          <StyledFeedItem>
            <StyledContent>
              <StyledTitle>No recent activity</StyledTitle>
            </StyledContent>
          </StyledFeedItem>
        )}
      </StyledFeedContainer>
    </DashboardCard>
  );
};
