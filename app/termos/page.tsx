import Link from "next/link";
import { ContactEmail, LegalPage, controllerName } from "@/app/components/public/legal-page";
import { LEGAL_READY } from "@/lib/legal";
import { pageMeta } from "@/lib/site";

export const metadata = { ...pageMeta({ title: "Termos de uso", description: "As regras para usar o NaBagagem: sua conta, seu conteúdo, a comunidade e os limites do serviço.", path: "/termos" }), ...(LEGAL_READY ? {} : { robots: { index: false } }) };

export default function TermsPage() {
  return <LegalPage title="Termos de uso">
    <p>Estes termos valem para quem usa o NaBagagem, operado por {controllerName}. Ao criar uma conta, você concorda com eles e com a <Link href="/privacidade">política de privacidade</Link>.</p>
    <h2>O serviço</h2>
    <p>O NaBagagem oferece roteiros prontos e ferramentas para planejar, registrar e compartilhar viagens. Não vendemos passagens, hospedagem nem passeios.</p>
    <h2>Sua conta</h2>
    <p>Use dados verdadeiros, proteja sua senha e avise se notar um acesso que não reconhece. Menores de 18 anos precisam da autorização de um responsável.</p>
    <h2>Seu conteúdo</h2>
    <p>O que você publica continua sendo seu. Você nos autoriza a guardar e exibir esse conteúdo no NaBagagem, conforme a visibilidade escolhida, enquanto ele estiver no site. Outras pessoas podem copiar para a própria conta o roteiro de uma viagem pública ou compartilhada; essas cópias continuam existindo mesmo que você exclua o original.</p>
    <p>Publique apenas o que você tem direito de usar, incluindo fotos de outras pessoas.</p>
    <h2>Regras da comunidade</h2>
    <ul>
      <li>Não publique conteúdo ilegal, ofensivo, discriminatório, enganoso ou que exponha dados de terceiros.</li>
      <li>Não envie spam, não se passe por outra pessoa e não tente invadir ou sobrecarregar o site.</li>
    </ul>
    <p>Você pode denunciar publicações no feed. Podemos remover conteúdo ou suspender contas que quebrem estas regras. Para contestar uma decisão, escreva para <ContactEmail />.</p>
    <h2>Informações de viagem</h2>
    <p>Roteiros, preços, horários, clima, rotas e câmbio servem de referência e podem estar desatualizados. Confirme com fontes oficiais antes de comprar ou viajar, principalmente vistos, vacinas, segurança e documentos.</p>
    <h2>Disponibilidade</h2>
    <p>Trabalhamos para manter o site no ar, mas pode haver falhas e mudanças. Guarde cópia de documentos importantes. Nada nestes termos reduz direitos garantidos pelo Código de Defesa do Consumidor.</p>
    <h2>Encerramento</h2>
    <p>Você pode excluir sua conta quando quiser, em <Link href="/dashboard/configuracoes">Configurações</Link>.</p>
    <h2>Lei aplicável</h2>
    <p>Valem as leis do Brasil. Se estes termos mudarem de forma importante, avisaremos no site antes. Dúvidas: <ContactEmail />.</p>
  </LegalPage>;
}
