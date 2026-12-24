<div align="center">
<img src="public/brand/icone.svg" alt="Iron Man" width="96" />

# Iron Man

Site de uma página em que a armadura é montada quadro a quadro conforme a rolagem.
</div>

- **Vercel:** https://iron-man-estevam.vercel.app
- **VPS:** https://iron-man.77-216-203-35.sslip.io

## Como rodar

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # gera a pasta out/, toda estática
```

Next.js 16, React 19, Tailwind 4, Framer Motion e Lenis. As duas sequências de 169 quadros ficam em `public/frames` e
`public/frames2`. O push na `main` publica na Vercel; para a VPS, `deploy/deploy.sh`.

## Marca

Anel de seis segmentos com núcleo triangular, em `public/brand` (`icone.svg`, `simbolo.svg`, `uma-cor.svg`).
Cores: ouro `#d4a22f`, tinta `#0a0a0b`, claro `#e4e4e7`.

## Origem

Baseado em [devinilabs/iron-man](https://github.com/devinilabs/iron-man). Arte de fã, sem uso comercial: Iron Man e Stark
Industries são marcas da Marvel.
