import styled from '@emotion/styled';

const StyledCard = styled.div`
  background: ${({ theme }) => theme.background.secondary};
  border: 1px solid ${({ theme }) => theme.border.color.light};
  border-radius: ${({ theme }) => theme.border.radius.md};
  padding: ${({ theme }) => theme.spacing(4)};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(3)};
  min-height: 200px;
`;

const StyledCardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
  color: ${({ theme }) => theme.font.color.secondary};
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const StyledCardBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const StyledLoadingPlaceholder = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: ${({ theme }) => theme.font.color.light};
  font-size: ${({ theme }) => theme.font.size.sm};
`;

type DashboardCardProps = {
  title: string;
  icon?: React.ReactNode;
  loading?: boolean;
  children: React.ReactNode;
};

export const DashboardCard = ({
  title,
  icon,
  loading,
  children,
}: DashboardCardProps) => {
  return (
    <StyledCard>
      <StyledCardHeader>
        {icon}
        {title}
      </StyledCardHeader>
      <StyledCardBody>
        {loading ? (
          <StyledLoadingPlaceholder>Loading...</StyledLoadingPlaceholder>
        ) : (
          children
        )}
      </StyledCardBody>
    </StyledCard>
  );
};
