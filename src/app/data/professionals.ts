
export interface Professional {
  id: number;
  name: string;
  specialty: string;
  registration: string;
  initials: string;
  inclusions: string[];
  services: string[];
  modality: ("online" | "presencial")[];
  description: string;
}
