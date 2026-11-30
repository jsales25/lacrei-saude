import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";

import SearchPageContent from "./index";
import * as professionalsService from "../../services/professionals";
import { theme } from "../../styles/theme";

function renderSearchPageContent() {
  return render(
    <ThemeProvider theme={theme}>
      <SearchPageContent />
    </ThemeProvider>,
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("SearchPageContent", () => {
  it("deve carregar os profissionais e aplicar os filtros", async () => {
    const user = userEvent.setup();

    renderSearchPageContent();

    expect(screen.getByRole("status")).toHaveTextContent(
      "Carregando profissionais",
    );
    expect(await screen.findByText("Mariana Oliveira")).toBeInTheDocument();
    expect(screen.getByText("Gabriel Santos")).toBeInTheDocument();
    expect(screen.getByText("Camila Ferreira")).toBeInTheDocument();

    const nameFilter = screen.getByRole("searchbox", {
      name: "Buscar profissional",
    });

    await user.type(nameFilter, "Mariana");
    expect(screen.getByText("Mariana Oliveira")).toBeInTheDocument();
    expect(screen.queryByText("Gabriel Santos")).not.toBeInTheDocument();

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Modalidade de atendimento" }),
      "presencial",
    );
    expect(screen.getByText("0 profissionais encontrados")).toBeInTheDocument();
    expect(screen.queryByText("Mariana Oliveira")).not.toBeInTheDocument();

    await user.clear(nameFilter);
    expect(screen.getByText("Gabriel Santos")).toBeInTheDocument();
    expect(screen.getByText("Camila Ferreira")).toBeInTheDocument();
    expect(screen.queryByText("Mariana Oliveira")).not.toBeInTheDocument();

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Especialidade" }),
      "Nutricionista",
    );
    expect(screen.getByText("Camila Ferreira")).toBeInTheDocument();
    expect(screen.queryByText("Gabriel Santos")).not.toBeInTheDocument();
  });

  it("deve exibir erro e permitir tentar carregar novamente", async () => {
    vi.spyOn(professionalsService, "getProfessionals").mockRejectedValueOnce(
      new Error("Falha simulada ao carregar profissionais"),
    );

    renderSearchPageContent();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Não foi possível carregar os profissionais",
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Tentar novamente" }),
    );

    expect(await screen.findByText("Mariana Oliveira")).toBeInTheDocument();
  });
});
