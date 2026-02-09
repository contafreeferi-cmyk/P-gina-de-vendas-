import { Pack, FAQItem } from './types';

export const PACKS: Pack[] = [
  { id: 1, name: "Cortes de Lifestyles", description: "Vídeos que transmitem autoridade.", benefits: ["Aspiração", "Público qualificado", "Premium", "Conversão"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 2, name: "Cortes de Futebol", description: "O esporte mais popular do mundo.", benefits: ["Gols icônicos", "Apaixonados", "Viralização", "Alcance"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 3, name: "Cortes de Carros", description: "Máquinas potentes e luxuosas.", benefits: ["Alta demanda", "Masculino", "Engajamento", "Luxo"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 4, name: "Cortes de Filmes", description: "Momentos inesquecíveis do cinema.", benefits: ["Cenas icônicas", "Conexão", "Global", "Nostalgia"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 5, name: "Cortes de Natureza", description: "Paz e beleza natural.", benefits: ["Beleza", "Relax", "Atemporal", "Retenção"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 6, name: "Cortes Motivacionais", description: "Dose diária de inspiração.", benefits: ["Inspiração", "Fiel", "Compartilhável", "Transformador"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 7, name: "Cortes de Simpsons", description: "A família mais famosa da TV.", benefits: ["Nostalgia", "Fiel", "Memes", "Atemporal"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 8, name: "Cortes de Viagens", description: "Destinos paradisíacos.", benefits: ["Paraísos", "Sonhador", "Viral", "Aspiracional"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 9, name: "Cortes Gringos", description: "Conteúdo internacional.", benefits: ["Viral gringo", "Diversificado", "Demanda", "Global"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 10, name: "Cortes de Games", description: "Momentos épicos dos jogos.", benefits: ["Gameplay", "Jovem", "Retenção", "Ação"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 11, name: "Cortes de Humor", description: "Vídeos engraçados.", benefits: ["Memes", "Amplo", "Risos", "Engajamento"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 12, name: "Cortes de Memes", description: "Cultura da internet.", benefits: ["Atuais", "Alto impacto", "Ativo", "Viral"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1531259683007-016a7b328775?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 13, name: "Cortes de Curiosidades", description: "Fatos desconhecidos.", benefits: ["Educativo", "Curioso", "Fácil", "Viral"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 14, name: "Cortes de Lifestyle", description: "Estilo sofisticado.", benefits: ["Estilo", "Premium", "Engajado", "Qualidade"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1520333789090-1afc82db536a?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 15, name: "Cortes de Séries", description: "Melhores produções.", benefits: ["Cenas épicas", "Cinéfilo", "Demanda", "Emozionante"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&q=80&w=400&h=400" },
  { id: 16, name: "Cortes de Aviação", description: "Fascinante mundo aéreo.", benefits: ["Aviões", "Cockpit", "Nichado", "Exclusivo"], price: "R$ 6,90", image: "https://images.unsplash.com/photo-1436491865332-7a61a109c7f3?auto=format&fit=crop&q=80&w=400&h=400" }
];

export const MAIN_OFFER_BENEFITS = [
  "Acesso a todos os 16 Packs Individuais (R$ 110,40)",
  "Atualizações Vitalícias Mensais com Novos Vídeos",
  "Manual 'Viralização Express' (E-book Exclusivo)",
  "Suporte VIP Prioritário via WhatsApp 24/7",
  "Estratégia Secreta de Monetização para Iniciantes",
  "Checklist: Configuração de Perfil de Alta Conversão",
  "Lista de Músicas em Alta para Engajamento Infinito",
  "Licença Comercial Completa (Venda para Clientes)",
  "Grupo de Alunos para Network e Troca de Dicas",
  "Bônus: 100 Modelos de Legendas Irresistíveis"
];

export const FAQS: FAQItem[] = [
  { question: "O acesso é imediato mesmo?", answer: "Sim! No exato momento em que o pagamento é aprovado, nosso sistema envia os dados de acesso diretamente para o seu e-mail de compra." },
  { question: "Corro risco de direitos autorais?", answer: "Zero risco. Todos os cortes são selecionados por curadores especialistas que garantem vídeos livres de strikes e prontos para monetização em qualquer rede social." },
  { question: "Dá para usar apenas pelo celular?", answer: "Com certeza. O ViralPack foi pensado para quem quer praticidade. Você baixa, edita no CapCut e posta tudo em menos de 10 minutos usando apenas o celular." },
  { question: "Como funciona a garantia?", answer: "É simples: se em até 7 dias você achar que o ViralPack não é para você, basta enviar um e-mail e devolvemos 100% do seu dinheiro. Sem perguntas e sem letras miúdas." }
];

export const PROS_CONS = {
  cons: [
    "Ficar horas minerando vídeos sem saber se vão viralizar.",
    "Lidar com bloqueios e perda de contas por copyright.",
    "Precisar de um setup caro e PC potente para editar.",
    "Ter que gravar a si mesmo todos os dias para ter conteúdo.",
    "Baixa retenção e vídeos que nunca saem das 200 views.",
    "Gastar rios de dinheiro tentando validar o que postar."
  ],
  pros: [
    "Biblioteca curada: vídeos que já foram testados e aprovados.",
    "Acesso vitalício: pague uma vez e receba vídeos para sempre.",
    "Edição em 1 clique: adicione sua marca d'água e pronto.",
    "Fature 100% anônimo: construa impérios sem aparecer.",
    "Retenção magnética: vídeos cortados para segurar o público.",
    "Crescimento orgânico: atalhos para sair do zero sem anúncios."
  ]
};
