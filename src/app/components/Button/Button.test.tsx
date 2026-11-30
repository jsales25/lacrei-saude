
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";

import Button from "./index";
import { theme } from "../../styles/theme";

function renderButton(children: React.ReactNode, props = {}) {
  return render(
    <ThemeProvider theme={theme}>
      <Button {...props}>{children}</Button>
    </ThemeProvider>
  );
}

describe("Button", () => {
  it("deve renderizar o texto recebido", () => {
    renderButton("Clique aqui");

    expect(
      screen.getByRole("button", { name: "Clique aqui" })
    ).toBeInTheDocument();
  });

  it("deve executar a função ao clicar", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    renderButton("Clique aqui", { onClick: handleClick });

    await user.click(
      screen.getByRole("button", { name: "Clique aqui" })
    );

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("não deve permitir interação quando estiver desabilitado", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    renderButton("Clique aqui", {
      disabled: true,
      onClick: handleClick,
    });

    const button = screen.getByRole("button", {
      name: "Clique aqui",
    });

    expect(button).toBeDisabled();

    await user.click(button);

    expect(handleClick).not.toHaveBeenCalled();
  });
});
