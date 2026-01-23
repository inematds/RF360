import { PrismaClient, BadgeTipo } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Criar Especialidades
  const especialidades = await Promise.all([
    prisma.especialidade.upsert({
      where: { nome: "Troca de Tela" },
      update: {},
      create: {
        nome: "Troca de Tela",
        descricao: "Substituição de display e touchscreen",
        icone: "smartphone",
        ordem: 1,
      },
    }),
    prisma.especialidade.upsert({
      where: { nome: "Troca de Bateria" },
      update: {},
      create: {
        nome: "Troca de Bateria",
        descricao: "Substituição de bateria original ou compatível",
        icone: "battery-charging",
        ordem: 2,
      },
    }),
    prisma.especialidade.upsert({
      where: { nome: "Reparo de Placa" },
      update: {},
      create: {
        nome: "Reparo de Placa",
        descricao: "Microsoldagem e reparo de componentes da placa",
        icone: "cpu",
        ordem: 3,
      },
    }),
    prisma.especialidade.upsert({
      where: { nome: "Software" },
      update: {},
      create: {
        nome: "Software",
        descricao: "Atualização, formatação e recuperação de dados",
        icone: "code",
        ordem: 4,
      },
    }),
    prisma.especialidade.upsert({
      where: { nome: "Troca de Conector" },
      update: {},
      create: {
        nome: "Troca de Conector",
        descricao: "Substituição de conector de carga ou fone",
        icone: "plug",
        ordem: 5,
      },
    }),
    prisma.especialidade.upsert({
      where: { nome: "Câmera" },
      update: {},
      create: {
        nome: "Câmera",
        descricao: "Reparo e substituição de câmeras frontal e traseira",
        icone: "camera",
        ordem: 6,
      },
    }),
  ]);

  console.log(`Created ${especialidades.length} especialidades`);

  // Criar Serviços no Catálogo
  const catalogoServicos = await Promise.all([
    prisma.catalogoServico.upsert({
      where: { id: "troca-tela-iphone-14" },
      update: {},
      create: {
        id: "troca-tela-iphone-14",
        especialidadeId: especialidades[0].id,
        nome: "Troca de Tela iPhone 14",
        descricao: "Substituição completa do display OLED",
        precoMinimo: 350,
        precoMaximo: 550,
        tempoEstimado: 60,
        marcas: ["Apple"],
      },
    }),
    prisma.catalogoServico.upsert({
      where: { id: "troca-tela-samsung-s23" },
      update: {},
      create: {
        id: "troca-tela-samsung-s23",
        especialidadeId: especialidades[0].id,
        nome: "Troca de Tela Samsung S23",
        descricao: "Substituição completa do display AMOLED",
        precoMinimo: 400,
        precoMaximo: 600,
        tempoEstimado: 60,
        marcas: ["Samsung"],
      },
    }),
    prisma.catalogoServico.upsert({
      where: { id: "troca-bateria-geral" },
      update: {},
      create: {
        id: "troca-bateria-geral",
        especialidadeId: especialidades[1].id,
        nome: "Troca de Bateria",
        descricao: "Substituição de bateria com garantia",
        precoMinimo: 80,
        precoMaximo: 200,
        tempoEstimado: 30,
        marcas: ["Apple", "Samsung", "Xiaomi", "Motorola"],
      },
    }),
    prisma.catalogoServico.upsert({
      where: { id: "reparo-placa" },
      update: {},
      create: {
        id: "reparo-placa",
        especialidadeId: especialidades[2].id,
        nome: "Reparo de Placa Lógica",
        descricao: "Diagnóstico e microsoldagem de componentes",
        precoMinimo: 150,
        precoMaximo: 500,
        tempoEstimado: 120,
        marcas: ["Apple", "Samsung", "Xiaomi", "Motorola"],
      },
    }),
    prisma.catalogoServico.upsert({
      where: { id: "formatacao" },
      update: {},
      create: {
        id: "formatacao",
        especialidadeId: especialidades[3].id,
        nome: "Formatação e Atualização",
        descricao: "Reset de fábrica e atualização de sistema",
        precoMinimo: 50,
        precoMaximo: 100,
        tempoEstimado: 60,
        marcas: ["Apple", "Samsung", "Xiaomi", "Motorola"],
      },
    }),
    prisma.catalogoServico.upsert({
      where: { id: "troca-conector-carga" },
      update: {},
      create: {
        id: "troca-conector-carga",
        especialidadeId: especialidades[4].id,
        nome: "Troca de Conector de Carga",
        descricao: "Substituição do módulo de carregamento",
        precoMinimo: 80,
        precoMaximo: 180,
        tempoEstimado: 45,
        marcas: ["Apple", "Samsung", "Xiaomi", "Motorola"],
      },
    }),
  ]);

  console.log(`Created ${catalogoServicos.length} catalogo servicos`);

  // Criar Badges
  const badges = await Promise.all([
    prisma.badge.upsert({
      where: { tipo: BadgeTipo.NOVATO },
      update: {},
      create: {
        tipo: BadgeTipo.NOVATO,
        nome: "Novato",
        descricao: "Completou seu primeiro atendimento",
        icone: "🌱",
        criterio: "Realizar 1 atendimento",
      },
    }),
    prisma.badge.upsert({
      where: { tipo: BadgeTipo.CONFIAVEL },
      update: {},
      create: {
        tipo: BadgeTipo.CONFIAVEL,
        nome: "Confiável",
        descricao: "10+ atendimentos realizados",
        icone: "🤝",
        criterio: "Realizar 10 atendimentos",
      },
    }),
    prisma.badge.upsert({
      where: { tipo: BadgeTipo.EXPERT },
      update: {},
      create: {
        tipo: BadgeTipo.EXPERT,
        nome: "Expert",
        descricao: "50+ atendimentos realizados",
        icone: "🎯",
        criterio: "Realizar 50 atendimentos",
      },
    }),
    prisma.badge.upsert({
      where: { tipo: BadgeTipo.MESTRE },
      update: {},
      create: {
        tipo: BadgeTipo.MESTRE,
        nome: "Mestre",
        descricao: "100+ atendimentos realizados",
        icone: "👑",
        criterio: "Realizar 100 atendimentos",
      },
    }),
    prisma.badge.upsert({
      where: { tipo: BadgeTipo.CINCO_ESTRELAS },
      update: {},
      create: {
        tipo: BadgeTipo.CINCO_ESTRELAS,
        nome: "5 Estrelas",
        descricao: "Avaliação média acima de 4.8",
        icone: "⭐",
        criterio: "Manter média 4.8+ com pelo menos 20 avaliações",
      },
    }),
    prisma.badge.upsert({
      where: { tipo: BadgeTipo.RESPOSTA_RAPIDA },
      update: {},
      create: {
        tipo: BadgeTipo.RESPOSTA_RAPIDA,
        nome: "Resposta Rápida",
        descricao: "Tempo médio de resposta menor que 30 minutos",
        icone: "⚡",
        criterio: "Manter tempo médio de resposta < 30 minutos",
      },
    }),
    prisma.badge.upsert({
      where: { tipo: BadgeTipo.ESPECIALISTA_APPLE },
      update: {},
      create: {
        tipo: BadgeTipo.ESPECIALISTA_APPLE,
        nome: "Especialista Apple",
        descricao: "20+ reparos em dispositivos Apple",
        icone: "🍎",
        criterio: "Realizar 20 reparos em iPhones/iPads",
      },
    }),
    prisma.badge.upsert({
      where: { tipo: BadgeTipo.ESPECIALISTA_SAMSUNG },
      update: {},
      create: {
        tipo: BadgeTipo.ESPECIALISTA_SAMSUNG,
        nome: "Especialista Samsung",
        descricao: "20+ reparos em dispositivos Samsung",
        icone: "📱",
        criterio: "Realizar 20 reparos em Samsung Galaxy",
      },
    }),
  ]);

  console.log(`Created ${badges.length} badges`);

  // Criar configurações padrão
  await prisma.configuracao.upsert({
    where: { chave: "comissao_plataforma" },
    update: {},
    create: {
      chave: "comissao_plataforma",
      valor: { gratuito: 15, pro: 10, premium: 5 },
      descricao: "Percentual de comissão por plano (%)",
    },
  });

  await prisma.configuracao.upsert({
    where: { chave: "planos_precos" },
    update: {},
    create: {
      chave: "planos_precos",
      valor: { gratuito: 0, pro: 79, premium: 149 },
      descricao: "Preço mensal dos planos (R$)",
    },
  });

  await prisma.configuracao.upsert({
    where: { chave: "timeout_conversa_minutos" },
    update: {},
    create: {
      chave: "timeout_conversa_minutos",
      valor: 30,
      descricao: "Tempo de inatividade para resetar conversa WhatsApp",
    },
  });

  console.log("Created configuracoes");

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
