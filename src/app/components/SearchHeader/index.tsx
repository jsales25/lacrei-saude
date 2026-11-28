"use client";

import { useState } from "react";
import styled from "styled-components";

const HeaderContainer = styled.header`
  width: 100%;
  background: linear-gradient(180deg, #f5fffb 0%, #fdfffe 100%);
`;

const HeaderContent = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.sm};

  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.xs};

  @media (min-width: 768px) {
    padding: ${({ theme }) => theme.spacing.lg};
    gap: ${({ theme }) => theme.spacing.md};
  }
`;

const Logo = styled.a`
  color: ${({ theme }) => theme.colors.semantic.text.accent};
  font-size: 20px;
  font-weight: 800;
  white-space: nowrap;
  text-decoration: none;
`;


const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  flex-shrink: 0;
  white-space: nowrap;

  @media (min-width: 768px) {
    gap: ${({ theme }) => theme.spacing.sm};
  }
`;


const LogoInitials = styled.span`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: #80cab1;
  color: #131313;

  font-size: 14px;
  font-weight: 800;
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};

  @media (min-width: 768px) {
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

const HelpButton = styled.button`
  min-width: 40px;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;

  padding: 0;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: transparent;

  color: ${({ theme }) => theme.colors.semantic.text.accent};
  cursor: pointer;

  @media (min-width: 768px) {
    min-width: 88px;
    min-height: 44px;
    padding: 0 ${({ theme }) => theme.spacing.md};

    border: 1px solid ${({ theme }) => theme.colors.semantic.background.accent};

    background-color: #ffffff;
  }
`;

const HelpIcon = styled.img`
  width: 22px;
  height: 22px;
  object-fit: contain;

  @media (min-width: 768px) {
    display: none;
  }
`;

const HelpText = styled.span`
  display: none;

  @media (min-width: 768px) {
    display: inline;
    font-size: 14px;
    font-weight: 600;
  }
`;

const ProfileButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};

  padding: 0;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.semantic.text.accent};
`;

const ProfileAvatar = styled.span`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;
  background-color: #80cab1;
  color: #131313;

  font-size: 14px;
  font-weight: 700;
`;

const ProfileArea = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const ProfileMenuButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 28px;
  height: 36px;
  padding: 0;

  border: none;
  background: transparent;
  color: #131313;
  cursor: pointer;

  @media (min-width: 768px) {
    display: none;
  }
`;

const ProfileArrowIcon = styled.img`
  width: 16px;
  height: 16px;
  display: block;
  object-fit: contain;
`;

const ProfileMenu = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 10;

  min-width: 140px;
  padding: ${({ theme }) => theme.spacing.xs};

  background-color: #ffffff;
  border: 1px solid ${({ theme }) => theme.colors.semantic.border.divider};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
`;

const ProfileMenuItem = styled.button`
  width: 100%;
  min-height: 40px;
  padding: ${({ theme }) => theme.spacing.sm};

  display: flex;
  align-items: center;

  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: transparent;
  color: #131313;
  font-size: 14px;
  text-align: left;
  cursor: pointer;

  &:hover {
    background-color: #f5fffb;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.semantic.border.focusInfo};
    outline-offset: 2px;
  }
`;

const QuitButton = styled.button`
  display: none;

  @media (min-width: 768px) {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;

    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.semantic.border.focusInfo};
    outline-offset: 2px;
  }
`;

const QuitIcon = styled.img`
  width: 20px;
  height: 20px;
  object-fit: contain;
`;

export default function SearchHeader() {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  return (
    <HeaderContainer>
      <HeaderContent>
        <LogoWrapper>
          <LogoInitials aria-hidden="true">LS</LogoInitials>

          <Logo href="/" aria-label="Lacrei Saúde - Página inicial">
            Lacrei Saúde
          </Logo>
        </LogoWrapper>

        <HeaderActions>
          <HelpButton as="button" type="button" aria-label="Ajuda">
            <HelpIcon src="/images/help-icon.png" alt="help button" />
            <HelpText>Ajuda</HelpText>
          </HelpButton>

          <ProfileArea>
            <ProfileButton type="button" aria-label="Perfil do usuário">
              <ProfileAvatar aria-hidden="true">J</ProfileAvatar>
            </ProfileButton>

            <ProfileMenuButton
              type="button"
              aria-label="Abrir opções do perfil"
              aria-expanded={isProfileMenuOpen}
              aria-controls="profile-menu"
              onClick={() => setIsProfileMenuOpen((previous) => !previous)}
            >
              <ProfileArrowIcon
                src={
                  isProfileMenuOpen
                    ? "/images/up-arrow-icon.png"
                    : "/images/down-arrow-icon.png"
                }
                alt="arrow icon"
              />
            </ProfileMenuButton>

            {isProfileMenuOpen && (
              <ProfileMenu id="profile-menu">
                <ProfileMenuItem
                  type="button"
                  onClick={() => setIsProfileMenuOpen(false)}
                >
                  Sair
                </ProfileMenuItem>
              </ProfileMenu>
            )}
          </ProfileArea>

          <QuitButton type="button" aria-label="Sair">
            <QuitIcon src="/images/quit-icon.png" alt="quit button" />
          </QuitButton>
        </HeaderActions>
      </HeaderContent>
    </HeaderContainer>
  );
}
