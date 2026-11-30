
import "styled-components";
import { theme } from "./theme";

type AppTheme = typeof theme;

declare module "styled-components" {
  // Necessário para estender a tipagem padrão do Styled Components.
  // A interface vazia permite a declaração de módulos do TypeScript.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends AppTheme {}
}
