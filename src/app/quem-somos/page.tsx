
"use client";

import Image from "next/image";
import styled from "styled-components";

import Header from "../components/Header";
import Footer from "../components/Footer";

const Main = styled.main`
  width: 100%;
  flex: 1;
`;

const AboutSection = styled.section`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing["2xl"]}
    ${({ theme }) => theme.spacing.md};

  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.spacing.xl};

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
    align-items: start;
    gap: ${({ theme }) => theme.spacing["2xl"]};
    padding: ${({ theme }) => theme.spacing["2xl"]}
      ${({ theme }) => theme.spacing.lg};
  }
`;

const TextContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const Title = styled.h1`
  margin: 0;

  color: ${({ theme }) => theme.colors.semantic.text.heading};

  font-size: 28px;
  font-weight: 700;
  line-height: 1.25;

  @media (min-width: 768px) {
    font-size: 32px;
  }
`;

const Description = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.semantic.text.body};

  font-size: 16px;
  line-height: 1.7;
`;

const ImageContainer = styled.div`
  width: 100%;
  position: relative;
  overflow: hidden;

  aspect-ratio: 4 / 3;
  border-radius: ${({ theme }) => theme.borderRadius.md};

  @media (min-width: 768px) {
    aspect-ratio: 4 / 4;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export default function QuemSomos() {
  return (
    <>
      <Header />

      <Main>
        <AboutSection aria-labelledby="about-title">
          <TextContent>
            <Title id="about-title">
              Atendimento qualificado, seguro e inclusivo
            </Title>

            <Description>
              Acreditamos que, ao possibilitar a inclusão clínica
              da nossa comunidade, transformamos o mundo.
            </Description>

            <Description>
              Foi pensando nisso, que a Lacrei Saúde nasceu em 2020
              com o propósito de oferecer a melhor experiência no
              acesso a profissionais de saúde para as pessoas
              LGBTQIAPN+.
            </Description>

            <Description>
              Atuamos de forma ética e embasada nas regras e
              diretrizes estabelecidas pelos órgãos de classe e
              regulamentadores.
            </Description>
          </TextContent>

          <ImageContainer>
            <Image
              src="/images/pessoa-arco-iris-rosto.png"
              alt="Pessoa sorrindo com pintura de arco-íris no rosto"
              fill
              priority
              sizes="(max-width: 767px) 100vw, 50vw"
            />
          </ImageContainer>
        </AboutSection>
      </Main>

      <Footer />
    </>
  );
}
