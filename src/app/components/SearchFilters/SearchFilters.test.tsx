
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import type { ComponentProps } from "react";

import SearchFilters from "./index";
import { theme } from "../../styles/theme";

type SearchFiltersProps = ComponentProps<typeof SearchFilters>;

const defaultProps: SearchFiltersProps = {
  searchTerm: "",
  specialty: "",
  modality: "",
  specialties: ["Psicóloga", "Nutricionista"],
  onSearchTermChange: vi.fn(),
  onSpecialtyChange: vi.fn(),
  onModalityChange: vi.fn(),
  onClear: vi.fn(),
};

function renderSearchFilters(
  props: Partial<SearchFiltersProps> = {}
) {
  return render(
    <ThemeProvider theme={theme}>
      <SearchFilters {...defaultProps} {...props} />
    </ThemeProvider>
  );
}

describe("SearchFilters", () => {
  it("deve renderizar todos os campos de busca", () => {
    renderSearchFilters();

    expect(
      screen.getByRole("searchbox", {
        name: "Buscar profissional",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("combobox", {
        name: "Especialidade",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("combobox", {
        name: "Modalidade de atendimento",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Limpar filtros",
      })
    ).toBeInTheDocument();
  });

  it("deve chamar o callback ao alterar o nome do profissional", () => {
    const onSearchTermChange = vi.fn();

    renderSearchFilters({ onSearchTermChange });

    const searchInput = screen.getByRole("searchbox", {
      name: "Buscar profissional",
    });

    fireEvent.change(searchInput, {
      target: { value: "Mariana" },
    });

    expect(onSearchTermChange).toHaveBeenCalledWith("Mariana");
  });

  it("deve chamar os callbacks ao alterar especialidade e modalidade", () => {
    const onSpecialtyChange = vi.fn();
    const onModalityChange = vi.fn();

    renderSearchFilters({
      onSpecialtyChange,
      onModalityChange,
    });

    fireEvent.change(
      screen.getByRole("combobox", {
        name: "Especialidade",
      }),
      {
        target: { value: "Psicóloga" },
      }
    );

    fireEvent.change(
      screen.getByRole("combobox", {
        name: "Modalidade de atendimento",
      }),
      {
        target: { value: "online" },
      }
    );

    expect(onSpecialtyChange).toHaveBeenCalledWith("Psicóloga");
    expect(onModalityChange).toHaveBeenCalledWith("online");
  });

  it("deve chamar o callback ao clicar em limpar filtros", () => {
    const onClear = vi.fn();

    renderSearchFilters({ onClear });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Limpar filtros",
      })
    );

    expect(onClear).toHaveBeenCalledTimes(1);
  });
});
