import Link from "next/link";
import { ContactEmail, LegalPage, controllerName } from "@/app/components/public/legal-page";
import { LEGAL_READY } from "@/lib/legal";
import { pageMeta } from "@/lib/site";

export const metadata = { ...pageMeta({ title: "Política de privacidade", description: "Quais dados o NaBagagem coleta, por que, com quem compartilha e como exportar ou excluir tudo.", path: "/privacidade" }), ...(LEGAL_READY ? {} : { robots: { index: false } }) };

export default function PrivacyPage() {
  return <LegalPage title="Política de privacidade">
    <p>O NaBagagem é operado por {controllerName}, controlador dos seus dados pessoais nos termos da Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018). Para qualquer assunto sobre privacidade, escreva para <ContactEmail />.</p>
    <h2>O que coletamos</h2>
    <ul>
      <li><strong>Conta:</strong> nome, e-mail e senha. A senha é guardada de forma cifrada e não temos como lê-la.</li>
      <li><strong>Perfil:</strong> nome de usuário, bio, link da foto, país de residência, interesses e países visitados, se você preencher.</li>
      <li><strong>Viagens:</strong> roteiros, lugares, datas, reservas, gastos, listas, fotos e documentos que você adicionar.</li>
      <li><strong>Comunidade:</strong> publicações, comentários, curtidas, pessoas que você segue ou bloqueia e denúncias.</li>
      <li><strong>Convites:</strong> o e-mail de quem você convidar para uma viagem.</li>
      <li><strong>Dados técnicos:</strong> endereço IP, navegador e registros de acesso, necessários para o site funcionar com segurança.</li>
    </ul>
    <p>Você pode ler os roteiros, fazer o quiz e montar o passaporte sem criar conta. O passaporte de quem não tem conta fica guardado no próprio navegador; ao compartilhar, os países marcados vão no link.</p>
    <h2>Para que usamos</h2>
    <ul>
      <li>Prestar o serviço que você pediu: criar a conta, guardar e compartilhar viagens (execução de contrato).</li>
      <li>Proteger o site, evitar abusos e analisar denúncias (legítimo interesse).</li>
      <li>Saber quais páginas públicas são mais visitadas, sem cookies e sem identificar você (legítimo interesse).</li>
      <li>Cumprir obrigações legais, quando houver.</li>
    </ul>
    <p>Não vendemos seus dados e não usamos o conteúdo das suas viagens para publicidade.</p>
    <h2>O que fica público</h2>
    <p>As viagens são privadas até você torná-las públicas ou criar um link de compartilhamento. Quem tiver o link consegue abrir a viagem. Seu nome, nome de usuário, bio e foto de perfil podem ser vistos por outras pessoas. Publicações seguem a visibilidade que você escolher; o padrão é pública.</p>
    <h2>Com quem compartilhamos</h2>
    <ul>
      <li><strong>Vercel:</strong> hospedagem do site e medição de visitas.</li>
      <li><strong>Neon:</strong> banco de dados, login e armazenamento de arquivos.</li>
      <li><strong>OpenStreetMap, Nominatim, Overpass e OSRM:</strong> mapas, busca de lugares e rotas. Recebem os lugares pesquisados. Ao exibir um mapa, seu navegador se conecta ao OpenStreetMap, que recebe seu endereço IP. O mapa-múndi do perfil é carregado pelo jsDelivr, da mesma forma.</li>
      <li><strong>Open-Meteo:</strong> previsão do tempo, a partir das coordenadas do destino.</li>
    </ul>
    <p>Parte desses serviços fica fora do Brasil. O banco de dados e os arquivos, por exemplo, ficam nos Estados Unidos. Também podemos fornecer dados quando a lei ou uma ordem judicial exigir.</p>
    <h2>Cookies</h2>
    <p>Usamos apenas cookies necessários para manter você conectado. Preferências, como o tema escuro, ficam no seu navegador.</p>
    <h2>Por quanto tempo guardamos</h2>
    <p>Enquanto sua conta existir. Ao excluir a conta, apagamos perfil, viagens, publicações e arquivos. Cópias de segurança e registros técnicos podem permanecer por um período limitado, até expirarem ou pelo prazo que a lei exigir.</p>
    <h2>Seus direitos</h2>
    <p>Você pode confirmar se tratamos seus dados, acessar, corrigir, levar para outro serviço, excluir, se opor a um uso e pedir informações sobre compartilhamento. Em <Link href="/dashboard/configuracoes">Configurações</Link> você exporta seus dados, corrige o perfil e exclui a conta. Para os demais pedidos, escreva para <ContactEmail />. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>
    <h2>Mudanças nesta política</h2>
    <p>Se mudarmos algo importante, avisaremos no site antes de a mudança valer.</p>
  </LegalPage>;
}
