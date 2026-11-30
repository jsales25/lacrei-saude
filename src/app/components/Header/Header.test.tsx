import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import Header from "./index";
import { theme } from "@/app/styles/theme";

function renderHeader() {
  return render(
    <ThemeProvider theme={theme}>
      <Header />
    </ThemeProvider>,
  );
}

describe("Header", () => {
  it("deve renderizar o logo com link para a página inicial", () => {
    renderHeader();

    const logo = screen.getByRole("link", {
      name: "Lacrei Saúde - Página inicial",
    });

    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("href", "/");
  });

  it("deve renderizar os links da navegação principal", () => {
    renderHeader();

    const navigation = screen.getByRole("navigation", {
      name: "Navegação principal",
    });

    const aboutLink = within(navigation).getByText("Quem somos").closest("a");

    const helpLink = within(navigation).getByText("Ajuda").closest("a");

    expect(aboutLink).toHaveAttribute("href", "#quem-somos");
    expect(helpLink).toHaveAttribute("href", "#ajuda");
  });

  it("deve renderizar o link Entrar com o destino correto", () => {
    renderHeader();

    const loginLink = screen.getByRole("link", {
      name: "Entrar",
    });

    expect(loginLink).toBeInTheDocument();
    expect(loginLink).toHaveAttribute("href", "#entrar");
  });
});
