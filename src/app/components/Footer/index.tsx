"use client";

import Link from "next/link";
import styled from "styled-components";
import BackToTop from "./BackToTop";

const FooterContainer = styled.footer`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.md};

  background-color: ${({ theme }) => theme.colors.semantic.background.default};

  color: ${({ theme }) => theme.colors.semantic.text.body};

  border-top: 1px solid ${({ theme }) => theme.colors.semantic.border.divider};
`;

const FooterContent = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;

  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: ${({ theme }) => theme.spacing.lg};
  row-gap: ${({ theme }) => theme.spacing.xl};

  @media (min-width: 769px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: ${({ theme }) => theme.spacing.lg};
    align-items: start;
  }
`;

const BrandSection = styled.div`
  display: none;

  @media (min-width: 768px) {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: ${({ theme }) => theme.spacing["2xl"]};
  }
`;

const Logo = styled(Link)`
  color: ${({ theme }) => theme.colors.semantic.text.accent};

  font-size: 30px;
  font-weight: 700;
  text-decoration: none;
  line-height: 1.2;

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.semantic.border.focusInfo};
    outline-offset: 4px;
    border-radius: ${({ theme }) => theme.borderRadius.sm};
  }
`;

const FooterSection = styled.nav`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.lg};

  min-width: 0;

  &:nth-of-type(3) {
    grid-column: 1 / -1;
  }

  @media (min-width: 768px) {
    &:nth-of-type(3) {
      grid-column: auto;
    }
  }
`;

const SectionTitle = styled.h2`
  margin: 0;

  color: ${({ theme }) => theme.colors.semantic.text.heading};

  font-size: 16px;
  font-weight: 700;
  line-height: 1.4;
`;

const FooterLink = styled(Link)`
  width: fit-content;

  color: ${({ theme }) => theme.colors.semantic.text.body};

  font-size: ${({ theme }) => theme.typography.text.sm.fontSize};
  font-weight: ${({ theme }) => theme.typography.text.sm.fontWeight};
  line-height: ${({ theme }) => theme.typography.text.sm.lineHeight};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.semantic.border.focusInfo};
    outline-offset: 3px;
  }
`;

const SocialLinks = styled.nav`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xl};
`;

const MobileSocialLinks = styled(SocialLinks)`
  grid-column: 1 / -1;
  justify-content: center;

  @media (min-width: 768px) {
    display: none;
  }
`;

const SocialLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  color: ${({ theme }) => theme.colors.semantic.text.accent};

  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.semantic.text.hover};
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.semantic.border.focusInfo};
    outline-offset: 4px;
    border-radius: ${({ theme }) => theme.borderRadius.sm};
  }

  svg {
    width: 24px;
    height: 24px;
  }
`;

const FooterBottom = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: ${({ theme }) => theme.spacing["2xl"]} auto 0;
  padding-top: ${({ theme }) => theme.spacing["2xl"]};

  border-top: 1px solid ${({ theme }) => theme.colors.semantic.border.divider};

  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};

  @media (min-width: 768px) {
    margin-top: ${({ theme }) => theme.spacing["2xl"]};
    padding-top: ${({ theme }) => theme.spacing["2xl"]};
  }
`;

const Notice = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.semantic.text.body};

  font-size: 14px;
  line-height: 1.6;
`;

const Copyright = styled.p`
  margin: ${({ theme }) => theme.spacing.sm} 0 0;

  color: ${({ theme }) => theme.colors.semantic.text.body};

  font-size: 14px;
  line-height: 1.6;
`;

const FooterActions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${({ theme }) => theme.spacing.md};
`;

function SocialIcons() {
  return (
    <>
      <SocialLink
        href="https://www.facebook.com/lacrei.saude/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        title="Facebook"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4Z" />
        </svg>
      </SocialLink>

      <SocialLink
        href="https://www.instagram.com/lacreisaude/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        title="Instagram"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      </SocialLink>

      <SocialLink
        href="https://www.linkedin.com/company/lacreisaude/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM3.6 8.8h3.2V20H3.6V8.8Zm5.2 0h3.1v1.5h.1c.4-.8 1.5-1.8 3.1-1.8 3.3 0 3.9 2.2 3.9 5V20h-3.2v-5.8c0-1.4 0-3.1-1.9-3.1s-2.1 1.5-2.1 3V20H8.8V8.8Z" />
        </svg>
      </SocialLink>

      <SocialLink
        href="mailto:contato@lacreisaude.com.br"
        aria-label="E-mail"
        title="E-mail"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="1" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      </SocialLink>
    </>
  );
}

export default function Footer() {
  return (
    <FooterContainer>
      <FooterContent>
        <BrandSection>
          <Logo href="/" aria-label="Lacrei Saúde - Página inicial">
            Lacrei Saúde
          </Logo>

          <SocialLinks aria-label="Redes sociais">
            <SocialIcons />
          </SocialLinks>
        </BrandSection>

        <FooterSection aria-label="Lacrei Saúde">
          <SectionTitle>Lacrei Saúde</SectionTitle>

          <FooterLink href="/quem-somos">Quem Somos</FooterLink>
          <FooterLink href="#nosso-proposito">Nosso Propósito</FooterLink>
          <FooterLink href="#missao-visao-valores">
            Missão, Visão e Valor
          </FooterLink>
          <FooterLink href="#acessibilidade">Acessibilidade</FooterLink>
        </FooterSection>

        <FooterSection aria-label="Saúde">
          <SectionTitle>Saúde</SectionTitle>

          <FooterLink href="/buscar">Buscar atendimento</FooterLink>
          <FooterLink href="#oferecer-atendimento">
            Oferecer atendimento
          </FooterLink>
        </FooterSection>

        <FooterSection aria-label="Segurança e Privacidade">
          <SectionTitle>Segurança e Privacidade</SectionTitle>

          <FooterLink href="#politica-de-privacidade">
            Política de Privacidade
          </FooterLink>
          <FooterLink href="#termos-de-uso">Termos de Uso</FooterLink>
          <FooterLink href="#direitos-de-titular">
            Direitos de Titular
          </FooterLink>
        </FooterSection>

        <MobileSocialLinks aria-label="Redes sociais">
          <SocialIcons />
        </MobileSocialLinks>
      </FooterContent>

      <FooterBottom>
        <Notice>
          A Lacrei Saúde não oferece tratamento médico emergencial. Em caso de
          emergência procure o hospital mais próximo.
        </Notice>

        <Notice>
          Em caso de auxílio psicológico, ligue para 188 (CVV) ou acesse o site
          https://cvv.org.br
        </Notice>

        <Copyright>
          Copyright © {new Date().getFullYear()} Lacrei Saúde. Todos os direitos
          reservados. CNPJ: 51.265.351/0001-65
        </Copyright>

        <FooterActions>
          <BackToTop />
        </FooterActions>
      </FooterBottom>
    </FooterContainer>
  );
}
