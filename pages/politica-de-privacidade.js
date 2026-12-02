import Link from "next/link";
import SeoHead from "../components/layout/SeoHead";

// ATENÇÃO: texto elaborado a partir do que o site realmente faz (formulário de contato,
// WhatsApp, cookies de medição e anúncios do Google, hospedagem e envio de e-mail).
// Deve ser revisado pela GGL (responsável pela empresa e/ou assessoria jurídica) antes de
// qualquer alteração de prazos, bases legais e contato do encarregado.

const ATUALIZADO_EM = "01/12/2026";
const EMAIL = "ggl@gglmoveis.com.br";

const secoes = [
  {
    titulo: "1. Quem somos",
    corpo: [
      "Esta política explica como a GGL INDUSTRIA DE MOVEIS DE ACO LTDA (CNPJ 02.985.342/0001-33), com sede na R. Dr. Eugênio José Bocchi, 645, Boa Vista, Ponta Grossa - PR, CEP 84070-430, trata os dados pessoais de quem visita o site www.gglmoveis.com.br e entra em contato conosco. Para a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018), a GGL é a controladora desses dados."
    ]
  },
  {
    titulo: "2. Quais dados coletamos",
    corpo: ["Coletamos apenas o necessário para atender você e medir o desempenho do site:"],
    lista: [
      "Dados do formulário de contato: nome, tipo de pessoa (pessoa física, empresa ou órgão público), razão social (quando empresa ou órgão público), telefone, e-mail, estado, cidade e a mensagem que você escrever.",
      "Contato por WhatsApp: ao escolher essa opção, o site monta uma mensagem com os dados do formulário e abre o WhatsApp para você enviá-la. A partir daí, a conversa segue as regras do próprio WhatsApp.",
      "Dados de navegação, somente se você aceitar os cookies: páginas visitadas, tempo no site, dispositivo, navegador, cidade aproximada e a origem da visita (por exemplo, busca do Google ou anúncio).",
      "Identificadores de clique de anúncios (como o GCLID do Google Ads), guardados junto ao formulário para sabermos qual anúncio gerou o contato."
    ]
  },
  {
    titulo: "3. Para que usamos os dados",
    corpo: [],
    lista: [
      "Responder pedidos de orçamento e dúvidas sobre os produtos, por e-mail, telefone ou WhatsApp.",
      "Medir quantas pessoas visitam o site e quais páginas e anúncios geram contato, para melhorar o site e a divulgação.",
      "Proteger o site contra spam e uso indevido, por exemplo com limite de envios por período."
    ]
  },
  {
    titulo: "4. Base legal",
    corpo: [
      "Tratamos os dados do formulário para atender o seu pedido de contato e orçamento (procedimentos preliminares relacionados a um possível contrato) e para nossos interesses legítimos de atendimento comercial e de segurança do site. Os cookies de medição e de publicidade só são ativados com o seu consentimento, que você pode recusar sem prejuízo ao uso do site."
    ]
  },
  {
    titulo: "5. Cookies e medição",
    corpo: [
      "Ao entrar no site, mostramos um aviso de cookies com as opções Aceitar e Recusar. Usamos o Google Tag Manager, o Google Analytics e o Google Ads para medir visitas e o resultado dos anúncios.",
      "Se você aceitar, esses serviços podem gravar cookies e usar identificadores no seu navegador. Se você recusar ou não responder, nenhum cookie de medição ou publicidade é gravado, e o Google pode receber apenas sinais agregados que não identificam você (modo de consentimento do Google).",
      "Para mudar a sua escolha depois, apague os cookies do site no navegador: o aviso aparece de novo na próxima visita."
    ]
  },
  {
    titulo: "6. Com quem compartilhamos",
    corpo: ["Não vendemos dados pessoais. Os dados podem ser tratados por empresas que prestam serviços para o funcionamento do site:"],
    lista: [
      "Google (Tag Manager, Analytics e Ads): medição de visitas e de anúncios.",
      "Vercel: hospedagem do site.",
      "Resend: envio dos e-mails com os pedidos de contato para a nossa equipe.",
      "WhatsApp (Meta): quando você escolhe falar conosco por esse canal."
    ]
  },
  {
    titulo: "7. Transferência para fora do Brasil",
    corpo: [
      "Alguns dos serviços acima operam em outros países. Quando isso ocorre, o tratamento segue as exigências da LGPD para transferência internacional de dados."
    ]
  },
  {
    titulo: "8. Por quanto tempo guardamos",
    corpo: [
      "Guardamos os dados do formulário pelo tempo necessário para atender o seu pedido, manter o histórico comercial e cumprir obrigações legais. Depois disso, eliminamos ou anonimizamos os dados. Você pode pedir a eliminação a qualquer momento, nos termos da lei."
    ]
  },
  {
    titulo: "9. Seus direitos",
    corpo: ["Pela LGPD, você pode pedir, a qualquer momento e gratuitamente:"],
    lista: [
      "confirmação de que tratamos seus dados e acesso a eles;",
      "correção de dados incompletos, inexatos ou desatualizados;",
      "anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desacordo com a lei;",
      "portabilidade dos dados;",
      "informação sobre com quem compartilhamos os dados;",
      "revogação do consentimento, quando o tratamento depender dele."
    ],
    depois: `Para exercer qualquer direito, escreva para ${EMAIL}. Respondemos no prazo previsto em lei.`
  },
  {
    titulo: "10. Segurança",
    corpo: [
      "Adotamos medidas técnicas e administrativas para proteger os dados contra acesso não autorizado, perda e uso indevido, como o acesso restrito às informações recebidas pelo formulário. Nenhum sistema é totalmente imune a riscos, e por isso pedimos que você não envie senhas ou dados sensíveis pelo formulário."
    ]
  },
  {
    titulo: "11. Mudanças nesta política",
    corpo: [
      "Podemos atualizar esta política quando o site ou a lei mudarem. A data da última atualização aparece no topo da página."
    ]
  },
  {
    titulo: "12. Contato",
    corpo: [
      `Dúvidas sobre esta política ou sobre seus dados: ${EMAIL}, telefones (42) 3025 2200 e (42) 3025 5045.`
    ]
  }
];

export default function PoliticaDePrivacidade() {
  return (
    <div>
      <SeoHead
        title="Política de Privacidade | GGL Móveis de Aço"
        description="Como a GGL Móveis de Aço trata os dados pessoais de quem visita o site e pede orçamento, e como exercer seus direitos pela LGPD."
        canonical="https://www.gglmoveis.com.br/politica-de-privacidade"
      />

      <main className="tw-mt-[130px] tw-mb-[110px] tw-px-[20px]">
        <article className="tw-max-w-[860px] tw-mx-auto">
          <nav aria-label="Breadcrumb" className="tw-text-[13px] tw-text-slate-500 tw-mb-[10px]">
            <Link href="/" className="hover:tw-text-blue hover:tw-underline">
              Início
            </Link>{" "}
            <span aria-hidden="true">/</span> <span className="tw-text-slate-600">Política de Privacidade</span>
          </nav>

          <h1 className="tw-text-[34px] md:tw-text-[42px] tw-leading-[1.1] tw-text-darkBlue">Política de Privacidade</h1>
          <p className="tw-mt-[8px] tw-text-[14px] tw-text-slate-500">Última atualização: {ATUALIZADO_EM}</p>

          {secoes.map((s) => (
            <section key={s.titulo} className="tw-mt-[30px]">
              <h2 className="tw-text-[22px] tw-text-darkBlue">{s.titulo}</h2>
              {s.corpo.map((texto) => (
                <p key={texto} className="tw-mt-[10px] tw-text-[16px] tw-leading-[1.65] tw-text-slate-700">
                  {texto}
                </p>
              ))}
              {s.lista ? (
                <ul className="tw-mt-[10px] tw-list-disc tw-pl-[22px] tw-space-y-[6px] tw-text-[16px] tw-leading-[1.6] tw-text-slate-700">
                  {s.lista.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {s.depois ? <p className="tw-mt-[10px] tw-text-[16px] tw-leading-[1.65] tw-text-slate-700">{s.depois}</p> : null}
            </section>
          ))}
        </article>
      </main>
    </div>
  );
}
