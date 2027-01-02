import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/ui/Navbar";

export const metadata: Metadata = { title: "Página não encontrada", description: "O endereço pode ter mudado ou ter sido digitado com erro.", robots: { index: false, follow: true } };

/** Mesmo miolo das páginas de documentos, que são HTML pronto em public/legal. */
const MIOLO = "<div class=\"lg lg-404\"><div class=\"lg-404-topo\"><p class=\"lg-cod\" aria-hidden=\"true\">404</p><div><h1>Página não encontrada</h1><p>O endereço pode ter mudado, ter sido digitado com erro ou a página saiu do ar.</p><p class=\"lg-rota\" id=\"lg-rota\"></p><div class=\"lg-acoes\"><a href=\"/\" class=\"lg-bt cheio\">Ir para o início</a><button type=\"button\" class=\"lg-bt\" id=\"lg-volta\">Voltar</button></div></div></div><div class=\"lg-404-grade\"><section><h2>Talvez você procure</h2><ul class=\"lg-lista\"><li><a href=\"/\"><strong>Início</strong><span>A animação completa, com som</span></a></li><li><a href=\"https://www.estevamsouza.com.br/contact\"><strong>Contato</strong><span>Fale com quem fez</span></a></li><li><a href=\"/legal\"><strong>Documentos</strong><span>Termos, privacidade e os outros</span></a></li></ul></section><nav class=\"lg-outros\" aria-label=\"Documentos\"><h2>Documentos</h2><a href=\"/legal/termos\">Termos de Uso</a><a href=\"/legal/privacidade\">Política de Privacidade</a><a href=\"/legal/cookies\">Política de Cookies</a><a href=\"/legal/lgpd\">LGPD: como cumprimos</a><a href=\"/legal/licenca\">Licença de Uso do Software</a><a href=\"/legal/dados\">Acordo de Tratamento de Dados (operador)</a><a href=\"/legal/retencao\">Política de Retenção e Descarte de Dados</a><a href=\"/legal/sla\">Acordo de Nível de Serviço (SLA)</a><a href=\"/legal/seguranca-informacao\">Política de Segurança da Informação</a></nav></div><p class=\"lg-data\">Chegou aqui por um link deste site? <a href=\"https://www.estevamsouza.com.br/contact\">Avise para a gente corrigir</a>.</p></div>";

export default function NaoEncontrada() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href="/legal/legal.css" />
      <Navbar />
      <main id="conteudo" className="pt-20" dangerouslySetInnerHTML={{ __html: MIOLO }} />
      <Footer />
      <script src="/legal/legal.js" defer />
    </>
  );
}
