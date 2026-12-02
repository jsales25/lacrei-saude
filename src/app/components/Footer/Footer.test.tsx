
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, within, fireEvent } from "@testing-library/react";
import { ThemeProvider } from "styled-components";

import Footer from "./index";
import { theme } from "@/app/styles/theme";

function renderFooter() {
  return render(
    <ThemeProvider theme={theme}>
      <Footer />
    </ThemeProvider>
  );
}

describe("Footer", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("deve renderizar o Footer e o logo da instituição", () => {
    renderFooter();

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    const logo = screen.getByRole("link", {
      name: "Lacrei Saúde - Página inicial",
      hidden: true,
    });

    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAccessibleName("Lacrei Saúde - Página inicial");
    expect(logo).toHaveAttribute("href", "/");
  });

  it("deve renderizar os links institucionais", () => {
    renderFooter();

    const lacreiNavigation = screen.getByRole("navigation", {
      name: "Lacrei Saúde",
    });
    const healthNavigation = screen.getByRole("navigation", {
      name: "Saúde",
    });
    const securityNavigation = screen.getByRole("navigation", {
      name: "Segurança e Privacidade",
    });

    expect(
      within(lacreiNavigation).getByRole("link", { name: "Quem Somos" })
    ).toHaveAttribute("href", "/quem-somos");

    expect(
      within(healthNavigation).getByRole("link", {
        name: "Buscar atendimento",
      })
    ).toHaveAttribute("href", "/buscar");

    expect(securityNavigation).toBeInTheDocument();
  });

  
it("deve renderizar os links das redes sociais", () => {
  renderFooter();

  const socialNavigation = screen.getByRole("navigation", {
    name: "Redes sociais",
  });

  expect(
    within(socialNavigation).getByRole("link", { name: "Facebook" })
  ).toHaveAttribute("href", "https://www.facebook.com/lacrei.saude/");

  expect(
    within(socialNavigation).getByRole("link", { name: "Instagram" })
  ).toHaveAttribute("href", "https://www.instagram.com/lacreisaude/");

  expect(
    within(socialNavigation).getByRole("link", { name: "LinkedIn" })
  ).toHaveAttribute("href", "https://www.linkedin.com/company/lacreisaude/");

  expect(
    within(socialNavigation).getByRole("link", { name: "E-mail" })
  ).toHaveAttribute("href", "mailto:contato@lacreisaude.com.br");
});


  it("deve voltar ao topo da página ao clicar no botão", () => {
    const scrollToSpy = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => {});

    renderFooter();

    const backToTopButton = screen.getByRole("button", {
      name: "Voltar ao topo da página",
    });

    fireEvent.click(backToTopButton);

    expect(scrollToSpy).toHaveBeenCalledWith({
      top: 0,
      behavior: "smooth",
    });
  });
});
