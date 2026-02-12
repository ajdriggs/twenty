import styled from '@emotion/styled';

import { ClientBreakdownWidget } from './components/ClientBreakdownWidget';
import { CryptoKPICards } from './components/CryptoKPICards';
import { DealFlowWidget } from './components/DealFlowWidget';
import { SourceChannelWidget } from './components/SourceChannelWidget';
import { TeamActivityFeed } from './components/TeamActivityFeed';
import { WinLossWidget } from './components/WinLossWidget';

const StyledPageContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  padding: ${({ theme }) => theme.spacing(6)};
  gap: ${({ theme }) => theme.spacing(4)};
`;

const StyledPageHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
`;

const StyledTitle = styled.h1`
  font-family: 'Space Grotesk', 'Geist', sans-serif;
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({ theme }) => theme.font.color.primary};
  margin: 0;
`;

const StyledSubtitle = styled.span`
  font-size: ${({ theme }) => theme.font.size.sm};
  color: ${({ theme }) => theme.font.color.tertiary};
`;

const StyledWidgetGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: ${({ theme }) => theme.spacing(4)};
`;

const StyledWideWidget = styled.div`
  grid-column: 1 / -1;
`;

export const OctavDashboardPage = () => {
  return (
    <StyledPageContainer>
      <StyledPageHeader>
        <StyledTitle>Command Center</StyledTitle>
        <StyledSubtitle>Octav CRM</StyledSubtitle>
      </StyledPageHeader>

      {/* KPI Cards — full width */}
      <CryptoKPICards />

      {/* Main widget grid */}
      <StyledWidgetGrid>
        <DealFlowWidget />
        <WinLossWidget />
        <SourceChannelWidget />
        <ClientBreakdownWidget />
      </StyledWidgetGrid>

      {/* Activity feed — full width */}
      <StyledWideWidget>
        <TeamActivityFeed />
      </StyledWideWidget>
    </StyledPageContainer>
  );
};
