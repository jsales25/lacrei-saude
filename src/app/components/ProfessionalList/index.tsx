"use client";

import ProfessionalCard from "../ProfessionalCard";
import styled from "styled-components";
import type { Professional } from "../../data/professionals";

interface ProfessionalListProps {
  professionals: Professional[];
}

const ListContainer = styled.section`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const ListTitle = styled.h1`
  margin: 0;

  color: ${({ theme }) => theme.colors.semantic.text.heading};

  font-size: 24px;
  font-weight: 700;
`;

const ResultsCount = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.semantic.text.body};

  font-size: 14px;
`;

const EmptyState = styled.div`
  width: 100%;
  padding: ${({ theme }) => theme.spacing["2xl"]};
  text-align: center;
  background-color: ${({ theme }) => theme.colors.semantic.background.subtle};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
`;

const EmptyTitle = styled.h2`
  margin: 0 0 ${({ theme }) => theme.spacing.sm};

  color: ${({ theme }) => theme.colors.semantic.text.heading};

  font-size: 20px;
`;

const EmptyDescription = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.semantic.text.body};

  font-size: ${({ theme }) => theme.typography.text.base.fontSize};
  font-weight: ${({ theme }) => theme.typography.text.base.fontWeight};
  line-height: ${({ theme }) => theme.typography.text.base.lineHeight};
`;

export default function ProfessionalList({
  professionals,
}: ProfessionalListProps) {
  return (
    <ListContainer aria-labelledby="results-title">
      <div>
        <ListTitle id="results-title">Profissionais disponíveis</ListTitle>

        <ResultsCount aria-live="polite">
          {professionals.length}{" "}
          {professionals.length === 1
            ? "profissional encontrado"
            : "profissionais encontrados"}
        </ResultsCount>
      </div>

      {professionals.length > 0 ? (
  professionals.map((professional) => (
    <ProfessionalCard
      key={professional.id}
      name={professional.name}
      specialty={professional.specialty}
      registration={professional.registration}
      initials={professional.initials}
      inclusions={professional.inclusions}
      services={professional.services}
      description={professional.description}
      onSchedule={() =>
        alert(`Você selecionou: ${professional.name}`)
      }
    />
  ))
) : (
  <EmptyState role="status">
    <EmptyTitle>
      Nenhum profissional encontrado
    </EmptyTitle>

    <EmptyDescription>
      Não encontramos profissionais com os filtros selecionados.
      Experimente alterar sua busca ou limpar os filtros.
    </EmptyDescription>
  </EmptyState>
)}
    </ListContainer>
  );
}
