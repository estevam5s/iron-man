<div align="center">

<img src="public/brand/icone.svg" alt="Logo: Iron Man" width="120" />

# Iron Man: a armadura montada conforme a rolagem

**Role a página e a armadura se monta quadro a quadro.**

Site de uma página em Next.js que troca os quadros de uma animação conforme a rolagem, com trilha instrumental original. É arte de fã, sem uso comercial.

🔗 **Site:** [iron-man-estevam.vercel.app](https://iron-man-estevam.vercel.app) · **Na VPS:** [iron-man.77-216-203-35.sslip.io](https://iron-man.77-216-203-35.sslip.io)

> 🤝 **Vai continuar o projeto (você ou outro agente/dev)?** Não troque a trilha por música com direitos autorais: a atual foi feita para este site. Mantenha o crédito do projeto de origem.

<br/>

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## 📑 Sumário

1. [O que é](#-o-que-é)
2. [É um SaaS ou Micro-SaaS?](#-é-um-saas-ou-micro-saas)
3. [Visão geral em números](#-visão-geral-em-números)
4. [Visão geral](#-visão-geral)
5. [Como rodar](#-como-rodar)
6. [Marca](#-marca)
7. [Origem](#-origem)
8. [Trilha](#-trilha)
9. [Estrutura de pastas](#-estrutura-de-pastas)
10. [Perguntas frequentes](#-perguntas-frequentes)
11. [Licença](#-licença)

---

## 🎯 O que é

Site de uma página em Next.js em que a armadura do Iron Man é montada quadro a quadro conforme a rolagem, com trilha original. Arte de fã sem uso comercial, baseada em devinilabs/iron-man.

---

## 🏷 É um SaaS ou Micro-SaaS?

Projeto de estudo e arte de fã. Não é um produto.

---

## 📊 Visão geral em números

| Item | Quantidade |
|---|---|
| Arquivos no repositório | 373 |
| Linhas de código | 1.468 |
| Linguagens principais | TypeScript (telas), TypeScript, CSS, Python |
| Telas (rotas de página) | 1 |

Contagem de 25/12/2026, sem dependências nem arquivos gerados pela instalação.

---

## 🔎 Visão geral

<div align="center">
<img src="public/brand/icone.svg" alt="Iron Man" width="96" />

# Iron Man

Site de uma página em que a armadura é montada quadro a quadro conforme a rolagem.
</div>

- **Vercel:** https://iron-man-estevam.vercel.app
- **VPS:** https://iron-man.77-216-203-35.sslip.io

---

## 💻 Como rodar

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # gera a pasta out/, toda estática
```

Next.js 16, React 19, Tailwind 4, Framer Motion e Lenis. As duas sequências de 169 quadros ficam em `public/frames` e
`public/frames2`. O push na `main` publica na Vercel; para a VPS, `deploy/deploy.sh`.

---

## 🎨 Marca

Anel de seis segmentos com núcleo triangular, em `public/brand` (`icone.svg`, `simbolo.svg`, `uma-cor.svg`).
Cores: ouro `#d4a22f`, tinta `#0a0a0b`, claro `#e4e4e7`.

---

## 📌 Origem

Baseado em [devinilabs/iron-man](https://github.com/devinilabs/iron-man). Arte de fã, sem uso comercial: Iron Man e Stark
Industries são marcas da Marvel.

---

## 📌 Trilha

A música de fundo é um rock instrumental original, feito por `scripts/trilha.py` (numpy, scipy e ffmpeg), servido em `public/audio/trilha.m4a` e tocado por `src/components/ui/Soundtrack.tsx`. Para usar outra música com licença, troque esse arquivo. Tenta tocar ao carregar; quando o navegador bloqueia o som automático, começa no primeiro clique, toque ou tecla. "Back in Black" não fica hospedada aqui: a gravação tem direitos autorais e o site é público.

---

## 📁 Estrutura de pastas

```text
src/app/  a página
public/   quadros da animação, marca e trilha
scripts/  preparo dos arquivos
deploy/   publicação na VPS
```

---

## ❓ Perguntas frequentes

**Por que o repositório é grande?**
Cada quadro da animação é uma imagem, e são centenas.

**Posso usar num trabalho comercial?**
Não. O personagem e a marca são da Marvel.

**Por que o som não começa sozinho às vezes?**
Os navegadores só liberam áudio depois que a pessoa interage com a página.

---

## 📄 Licença

Arte de fã, sem uso comercial. Iron Man e Stark Industries são marcas da Marvel. Projeto de origem: [devinilabs/iron-man](https://github.com/devinilabs/iron-man).

---

<div align="center">

Feito por [Estevam Souza](https://www.estevamsouza.com.br)

</div>
