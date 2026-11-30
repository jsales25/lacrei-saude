import professionalsData from "../data/professionals.json";
import type { Professional } from "../data/professionals";

const professionals: Professional[] = professionalsData.map(
  (professional) => ({
    ...professional,
    modality: professional.modality.map((modality) => {
      if (modality !== "online" && modality !== "presencial") {
        throw new Error(`Modalidade de atendimento inválida: ${modality}`);
      }

      return modality;
    }),
  }),
);

export async function getProfessionals(): Promise<Professional[]> {
  await new Promise<void>((resolve) => setTimeout(resolve, 300));

  return professionals;
}
