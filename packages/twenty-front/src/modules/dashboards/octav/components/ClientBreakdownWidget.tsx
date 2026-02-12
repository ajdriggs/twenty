import styled from '@emotion/styled';

import { useClientBreakdown } from '../hooks/useClientBreakdown';

import { DashboardCard } from './DashboardCard';

const StyledColumns = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing(4)};
  flex: 1;
`;

const StyledColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1)};
`;

const StyledColumnHeader = styled.div`
  font-size: ${({ theme }) => theme.font.size.xs};
  color: ${({ theme }) => theme.font.color.tertiary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: ${({ theme }) => theme.spacing(1)};
`;

const StyledRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => `${theme.spacing(1)} 0`};
  border-bottom: 1px solid ${({ theme }) => theme.border.color.light};
`;

const StyledLabel = styled.div`
  font-size: ${({ theme }) => theme.font.size.sm};
  color: ${({ theme }) => theme.font.color.secondary};
`;

const StyledValue = styled.div`
  font-family: 'Geist Mono', 'DM Mono', monospace;
  font-size: ${({ theme }) => theme.font.size.sm};
  color: ${({ theme }) => theme.font.color.primary};
`;

export const ClientBreakdownWidget = () => {
  const { clientTypeBreakdown, clientCategoryBreakdown, loading } =
    useClientBreakdown();

  return (
    <DashboardCard title="Client Breakdown" loading={loading}>
      <StyledColumns>
        <StyledColumn>
          <StyledColumnHeader>By Type</StyledColumnHeader>
          {clientTypeBreakdown.slice(0, 8).map((item) => (
            <StyledRow key={item.label}>
              <StyledLabel>{item.label}</StyledLabel>
              <StyledValue>{item.count}</StyledValue>
            </StyledRow>
          ))}
        </StyledColumn>
        <StyledColumn>
          <StyledColumnHeader>By Category</StyledColumnHeader>
          {clientCategoryBreakdown.slice(0, 8).map((item) => (
            <StyledRow key={item.label}>
              <StyledLabel>{item.label}</StyledLabel>
              <StyledValue>{item.count}</StyledValue>
            </StyledRow>
          ))}
        </StyledColumn>
      </StyledColumns>
    </DashboardCard>
  );
};
