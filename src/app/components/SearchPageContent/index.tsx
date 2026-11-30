"use client";

import { useEffect, useState } from "react";
import styled from "styled-components";
import Button from "../Button";

import SearchFilters from "../SearchFilters";
import ProfessionalList from "../ProfessionalList";
import type { Professional } from "../../data/professionals";
import { getProfessionals } from "../../services/professionals";
import SearchHeader from "../SearchHeader";

const ContentContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
`;

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.md};

  padding: ${({ theme }) => theme.spacing.lg};

  background-color: ${({ theme }) =>
    theme.colors.semantic.background.errorSubtle};

  border: 1px solid ${({ theme }) => theme.colors.semantic.border.error};

  border-radius: ${({ theme }) => theme.borderRadius.md};
`;

const ErrorIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 32px;
  height: 32px;

  border-radius: ${({ theme }) => theme.borderRadius.full};

  background-color: ${({ theme }) => theme.colors.semantic.background.default};

  color: ${({ theme }) => theme.colors.semantic.icon.error};

  font-weight: 700;
  font-size: 20px;
`;

const ErrorTitle = styled.h2`
  color: ${({ theme }) => theme.colors.semantic.text.error};
  font-size: ${({ theme }) => theme.typography.text.xlHigh200.fontSize};
  font-weight: 700;
`;

const ErrorMessage = styled.p`
  color: ${({ theme }) => theme.colors.semantic.text.body};
  font-size: ${({ theme }) => theme.typography.text.base.fontSize};
  line-height: ${({ theme }) => theme.typography.text.base.lineHeight};
`;

export default function SearchPageContent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [modality, setModality] = useState<"" | "online" | "presencial">("");
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isActive = true;

    getProfessionals()
      .then((loadedProfessionals) => {
        if (isActive) {
          setProfessionals(loadedProfessionals);
        }
      })
      .catch((error: unknown) => {
        if (isActive) {
          setLoadError(
            error instanceof Error && error.message
              ? error.message
              : "Não foi possível carregar os profissionais.",
          );
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [retryCount]);

  const specialties = Array.from(
    new Set(professionals.map((professional) => professional.specialty)),
  );

  const filteredProfessionals = professionals.filter((professional) => {
    const matchesName = professional.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    const matchesSpecialty = !specialty || professional.specialty === specialty;

    const matchesModality =
      !modality || professional.modality.includes(modality);

    return matchesName && matchesSpecialty && matchesModality;
  });

  return (
    <ContentContainer>
      <SearchHeader />

      <SearchFilters
        searchTerm={searchTerm}
        specialty={specialty}
        modality={modality}
        specialties={specialties}
        onSearchTermChange={setSearchTerm}
        onSpecialtyChange={setSpecialty}
        onModalityChange={setModality}
        onClear={() => {
          setSearchTerm("");
          setSpecialty("");
          setModality("");
        }}
      />

      {isLoading ? (
        <p role="status">Carregando profissionais...</p>
      ) : loadError ? (
        <ErrorContainer role="alert">
          <ErrorIcon aria-hidden="true">!</ErrorIcon>

          <ErrorTitle>Não foi possível carregar os profissionais</ErrorTitle>

          <ErrorMessage>
            Ocorreu um problema ao buscar os profissionais. Por favor, tente
            novamente em instantes.
          </ErrorMessage>

          <Button
            onClick={() => {
              setIsLoading(true);
              setLoadError(null);
              setRetryCount((count) => count + 1);
            }}
          >
            Tentar novamente
          </Button>
        </ErrorContainer>
      ) : (
        <ProfessionalList professionals={filteredProfessionals} />
      )}
    </ContentContainer>
  );
}
