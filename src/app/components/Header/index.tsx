"use client";

import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";

const HeaderContainer = styled.header`
  width: 100%;
  background-color: ${({ theme }) => theme.colors.semantic.background.default};
`;

const HeaderContent = styled.div`
  width: 100%;
  max-width: 1200px;
  min-height: 80px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.md};

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};

  @media (min-width: 641px) {
    min-height: 88px;
    padding: 0 ${({ theme }) => theme.spacing.lg};
  }
`;

const Logo = styled(Link)`
  color: ${({ theme }) => theme.colors.semantic.text.accent};

  font-size: 20px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.semantic.border.focusInfo};
    outline-offset: 4px;
    border-radius: ${({ theme }) => theme.borderRadius.sm};
  }

  @media (min-width: 641px) {
    font-size: 24px;
  }
`;

const Navigation = styled.nav`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  @media (min-width: 641px) {
    gap: ${({ theme }) => theme.spacing["2xl"]};
  }
`;

const NavigationLink = styled(Link)`
  display: none;

  color: ${({ theme }) => theme.colors.semantic.text.accent};

  font-size: 16px;
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.semantic.border.focusInfo};
    outline-offset: 4px;
  }

  @media (min-width: 641px) {
    display: inline-block;
  }
`;

const HelpIconLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 30px;
  height: 30px;
  flex-shrink: 0;

  color: ${({ theme }) => theme.colors.semantic.text.accent};

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.semantic.border.focusInfo};
    outline-offset: 3px;
    border-radius: ${({ theme }) => theme.borderRadius.sm};
  }

  svg {
    width: 24px;
    height: 24px;
  }

  @media (min-width: 641px) {
    display: none;
  }
`;

const LoginButton = styled(Link)`
  min-width: 50px;
  min-height: 50px;
  padding: 0;

  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  background-color: ${({ theme }) => theme.colors.semantic.background.accent};

  color: ${({ theme }) => theme.colors.semantic.text.invert};

  border-radius: ${({ theme }) => theme.borderRadius.md};

  text-decoration: none;

  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${({ theme }) =>
      theme.colors.semantic.background.accentHover};
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.semantic.border.focusInfo};
    outline-offset: 3px;
  }

  svg {
    width: 20px;
    height: 20px;
  }

  @media (min-width: 641px) {
    min-width: 144px;
    min-height: 44px;
    padding: ${({ theme }) => theme.spacing.sm}
      ${({ theme }) => theme.spacing.lg};

    border-radius: ${({ theme }) => theme.borderRadius.md};

    font-size: 16px;
    font-weight: 700;

    svg {
      display: none;
    }
  }
`;

const LoginText = styled.span`
  display: none;

  @media (min-width: 641px) {
    display: inline;
  }
`;

export default function Header() {
  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo href="/" aria-label="Lacrei Saúde - Página inicial">
          Lacrei Saúde
        </Logo>

        <Navigation aria-label="Navegação principal">
          <NavigationLink href="/quem-somos">Quem somos</NavigationLink>

          <NavigationLink href="#ajuda">Ajuda</NavigationLink>

          <HelpIconLink href="#ajuda" aria-label="Ajuda">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M9.6 9a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2-2.4 3.5" />
              <path d="M12 17h.01" />
            </svg>
          </HelpIconLink>

          <LoginButton href="#entrar" aria-label="Entrar">
            <LoginText>Entrar</LoginText>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21v-2a8 8 0 0 1 16 0v2H4Z" />
            </svg>
          </LoginButton>
        </Navigation>
      </HeaderContent>
    </HeaderContainer>
  );
}
