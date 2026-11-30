import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "styled-components";

import ProfessionalList from "./index";
import { theme } from "../../styles/theme";
import type { Professional } from "../../data/professionals";


vi.mock("../ProfessionalCard", () => ({
  default: ({
    name,
    onSchedule,
  }: {
    name: string;
    onSchedule: () => void;
  }) => (
    <div data-testid="professional-card">
      <span>{name}</span>
      <button type="button" onClick={onSchedule}>
        Agendar consulta
      </button>
    </div>
  ),
}));


const mockProfessionals: Professional[] = [
  {
    id: 1,
    name: "Mariana Oliveira",
    specialty: "Psicóloga",
    registration: "CRP 01/12345",
    initials: "MO",
    inclusions: ["Atendimento inclusivo"],
    services: ["Psicoterapia"],
    modality: ["online"],
    description: "Atendimento psicológico.",
  },
  {
    id: 2,
    name: "Gabriel Santos",
    specialty: "Clínico geral",
    registration: "CRM 12345",
    initials: "GS",
    inclusions: ["Atendimento inclusivo"],
    services: ["Consulta geral"],
    modality: ["presencial", "online"],
    description: "Atendimento médico.",
  },
];

function renderProfessionalList(professionals: Professional[]) {
  return render(
    <ThemeProvider theme={theme}>
      <ProfessionalList professionals={professionals} />
    </ThemeProvider>,
  );
}

beforeEach(() => {
  vi.spyOn(window, "alert").mockImplementation(() => {});
});

describe("ProfessionalList", () => {
  it("deve exibir os profissionais recebidos", () => {
    renderProfessionalList(mockProfessionals);

    expect(screen.getByText("Mariana Oliveira")).toBeInTheDocument();
    expect(screen.getByText("Gabriel Santos")).toBeInTheDocument();
  });

  it("deve utilizar o singular quando houver apenas um profissional", () => {
    renderProfessionalList([mockProfessionals[0]]);

    expect(screen.getByText("1 profissional encontrado")).toBeInTheDocument();
  });


it("deve executar o agendamento para o profissional selecionado", async () => {
  const user = userEvent.setup();

  renderProfessionalList(mockProfessionals);

  const scheduleButtons = screen.getAllByRole("button", {
    name: "Agendar consulta",
  });

  await user.click(scheduleButtons[0]);

  expect(window.alert).toHaveBeenCalledWith(
    "Você selecionou: Mariana Oliveira"
  );
});


  it("deve exibir a quantidade correta de profissionais", () => {
    renderProfessionalList(mockProfessionals);

    expect(screen.getByText("2 profissionais encontrados")).toBeInTheDocument();
  });

  it("deve exibir a mensagem quando não houver profissionais", () => {
    renderProfessionalList([]);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Nenhum profissional encontrado",
    );

    expect(
      screen.getByText(
        /Não encontramos profissionais com os filtros selecionados/,
      ),
    ).toBeInTheDocument();
  });
});
