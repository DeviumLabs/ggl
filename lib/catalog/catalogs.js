import { categories } from "./categories.js";

// Busca a descrição pela slug da categoria (não pela posição no array)
const descriptionOf = (slug) => categories.find((c) => c.slug === slug)?.description ?? "";

export const catalogs = [
  {
    title: "Armários Vestiários",
    slug: "armarios-vestiarios",
    products: [
      {
        name: "GRI",
        slug: "gri",
        cover: "/assets/products/locker-rooms/gri4.png",
        description:
          "Roupeiro de aço com portas inteiriças, de 1 a 4 portas. Ideal para guardar roupas e uniformes completos.",
        seoTitle: "Armário Vestiário de Aço GRI, 1 a 4 Portas | GGL",
        seoDescription:
          "Armário vestiário de aço GRI com portas inteiriças, de 1 a 4 portas e ventilação nas portas. Fabricação própria em Ponta Grossa-PR. Peça seu orçamento.",
        longDescription:
          "O GRI é o armário vestiário (roupeiro) de aço com portas inteiriças, de cima a baixo: cada usuário tem um compartimento alto para pendurar roupas, uniformes e guardar calçados. É indicado para vestiários de indústrias, empresas, academias e escolas. Disponível de 1 a 4 portas (GRI-1 a GRI-4), com ventilação nas portas.",
        specs: [
          { label: "Portas", value: "1, 2, 3 ou 4 portas inteiriças (GRI-1 a GRI-4)" },
          { label: "Fechamento", value: "Fecho, pitão para cadeado ou fechadura com chave" },
          { label: "Ventilação", value: "Furo redondo, furo quadrado ou veneziana nas portas" },
          { label: "Pés", value: "Sapata 50 mm, sapata 40x40 ou sapata niveladora" },
          { label: "Material", value: "Aço galvanizado ou chapa fina a frio" },
        ],
        models: [
          {
            name: "GRI-1",
            scale: { height: "1900 mm", width: "330 mm", depth: "420 mm" },
          },
          {
            name: "GRI-2",
            scale: { height: "1900 mm", width: "630 mm", depth: "420 mm" },
          },
          {
            name: "GRI-3",
            scale: { height: "1900 mm", width: "930 mm", depth: "420 mm" },
          },
          {
            name: "GRI-4",
            scale: { height: "1900 mm", width: "1250 mm", depth: "420 mm" },
          },
        ],
        images: [
          "/assets/products/locker-rooms/gri1.png",
          "/assets/products/locker-rooms/gri2.png",
          "/assets/products/locker-rooms/gri3.png",
          "/assets/products/locker-rooms/gri4.png",
        ],
      },
      {
        name: "Insalubre e GAL",
        slug: "especiais",
        description:
          "Roupeiros especiais de aço: modelo Insalubre, com divisória interna, e GAL, com 12 portas.",
        seoTitle: "Armário Vestiário Insalubre e GAL 12 Portas | GGL",
        seoDescription:
          "Roupeiros especiais de aço: modelo Insalubre, com divisória interna nas portas, e GAL, com 12 portas. Fabricação própria GGL. Peça seu orçamento.",
        longDescription:
          "Linha de armários vestiários especiais. O modelo Insalubre tem 2 portas sobrepostas com divisória interna em cada compartimento, pensado para ambientes insalubres. O GAL tem 12 portas (3 colunas com 4 portas cada) para guardar pertences de muitos usuários em pouco espaço, com opção de portas coloridas.",
        specs: [
          { label: "Insalubre", value: "2 portas sobrepostas com divisória interna em cada compartimento" },
          { label: "GAL", value: "12 portas (3 colunas x 4 portas)" },
          { label: "Fechamento", value: "Fecho, pitão para cadeado ou fechadura com chave" },
          { label: "Ventilação", value: "Furo redondo, furo quadrado ou veneziana nas portas" },
          { label: "Material", value: "Aço galvanizado ou chapa fina a frio" },
        ],
        models: [
          {
            name: "GAL",
            scale: { height: "1900 mm", width: "930 mm", depth: "420 mm" },
          },
          {
            name: "Insalubre",
            scale: { height: "1900 mm", width: "1000 mm", depth: "420 mm" },
          },
        ],
        images: [
          "/assets/products/locker-rooms/roupeiro.png",
          "/assets/products/locker-rooms/insalubre.png",
          "/assets/products/locker-rooms/detail1.png",
          "/assets/products/locker-rooms/detail2.png",
          "/assets/products/locker-rooms/detail3.png",
        ],
      },
      {
        name: "GRSP 2-8",
        slug: "grsp2-8",
        cover: "/assets/products/locker-rooms/grs8.png",
        description:
          "Roupeiro de aço com portas sobrepostas: 2, 4, 6 ou 8 portas, com pitão para cadeado ou fechadura.",
        seoTitle: "Armário Vestiário de Aço 2 a 8 Portas GRSP | GGL",
        seoDescription:
          "Armário vestiário de aço com portas sobrepostas: 2, 4, 6 ou 8 portas, com pitão para cadeado ou fechadura. Fabricação própria GGL. Peça seu orçamento.",
        longDescription:
          "O GRSP é o armário vestiário (roupeiro) de aço com portas sobrepostas: duas portas por coluna, uma em cima da outra, o que dobra o número de usuários no mesmo espaço. Disponível com 2, 4, 6 ou 8 portas. A versão GRSP vem com pitão para cadeado, e a GRSF com fechadura.",
        specs: [
          { label: "Portas", value: "2, 4, 6 ou 8 portas sobrepostas (2 por coluna)" },
          { label: "Fechamento", value: "Pitão para cadeado (GRSP) ou fechadura (GRSF)" },
          { label: "Ventilação", value: "Furo redondo, furo quadrado ou veneziana nas portas" },
          { label: "Pés", value: "Sapata 50 mm, sapata 40x40 ou sapata niveladora" },
          { label: "Material", value: "Aço galvanizado ou chapa fina a frio" },
        ],
        models: [
          {
            name: "GRSP-2",
            scale: { height: "1900 mm", width: "330 mm", depth: "420 mm" },
          },
          {
            name: "GRSP-4",
            scale: { height: "1900 mm", width: "630 mm", depth: "420 mm" },
          },
          {
            name: "GRSP-6",
            scale: { height: "1900 mm", width: "930 mm", depth: "420 mm" },
          },
          {
            name: "GRSP-8",
            scale: { height: "1900 mm", width: "1250 mm", depth: "420 mm" },
          },
        ],
        images: [
          "/assets/products/locker-rooms/grs2.png",
          "/assets/products/locker-rooms/grs4.png",
          "/assets/products/locker-rooms/grs6.png",
          "/assets/products/locker-rooms/grs8.png",
        ],
      },
      {
        name: "GRSP 4/2 - 20",
        slug: "grsp42-8",
        cover: "/assets/products/locker-rooms/grs20.png",
        description:
          "Roupeiro de aço com 4 portas por coluna: de 4 a 20 portas para guardar pertences de muitos usuários.",
        seoTitle: "Armário Vestiário de Aço 4 a 20 Portas GRSP | GGL",
        seoDescription:
          "Armário roupeiro de aço com 4 a 20 portas (4 por coluna), para guardar pertences de muitos funcionários em pouco espaço. Fabricação própria GGL. Orçamento.",
        longDescription:
          "Armário vestiário (roupeiro) de aço com portas menores, 4 por coluna, para quem precisa atender muitos usuários: ideal para guardar bolsas, mochilas, capacetes e pertences pessoais. Disponível com 4, 8, 12, 16 ou 20 portas (GRSP 4/2 a GRSP 20), com pitão para cadeado ou fechadura.",
        specs: [
          { label: "Portas", value: "4, 8, 12, 16 ou 20 portas (4 por coluna)" },
          { label: "Fechamento", value: "Pitão para cadeado (GRSP) ou fechadura (GRSF)" },
          { label: "Ventilação", value: "Furo redondo, furo quadrado ou veneziana nas portas" },
          { label: "Pés", value: "Sapata 50 mm, sapata 40x40 ou sapata niveladora" },
          { label: "Material", value: "Aço galvanizado ou chapa fina a frio" },
        ],
        models: [
          {
            name: "GRSP 4/2",
            scale: { height: "1900 mm", width: "330 mm", depth: "420 mm" },
          },
          {
            name: "GRSP 8/4",
            scale: { height: "1900 mm", width: "630 mm", depth: "420 mm" },
          },
          {
            name: "GRSP 12",
            scale: { height: "1900 mm", width: "930 mm", depth: "420 mm" },
          },
          {
            name: "GRSP 16",
            scale: { height: "1900 mm", width: "1250 mm", depth: "420 mm" },
          },
          {
            name: "GRSP 20",
            scale: { height: "1900 mm", width: "1540 mm", depth: "420 mm" },
          },
        ],
        images: [
          "/assets/products/locker-rooms/grs42.png",
          "/assets/products/locker-rooms/grs84.png",
          "/assets/products/locker-rooms/grs12.png",
          "/assets/products/locker-rooms/grs16.png",
          "/assets/products/locker-rooms/grs20.png",
        ],
      },
    ],
  },
  {
    title: "Armários",
    slug: "armarios",
    description: descriptionOf("armarios"),
    products: [
      {
        name: "A402",
        slug: "a402",
        description: descriptionOf("armarios"),
        models: [
          {
            name: "A402",
            scale: { height: "1998 mm", width: "900 mm", depth: "400 mm" },
          },
          {
            name: "A403",
            scale: { height: "1998 mm", width: "1200 mm", depth: "450 mm" },
          },
          {
            name: "A407",
            scale: { height: "1750 mm", width: "750 mm", depth: "330 mm" },
          },
          {
            name: "AZ",
            scale: { height: "1998 mm", width: "1200 mm", depth: "400 mm" },
          },
        ],
        images: ["/assets/products/cabinets/a402_1.png"],
      },
      {
        name: "Armário Professor",
        slug: "professor",
        description: "Armário de aço para sala dos professores, escolas e escritórios.",
        seoTitle: "Armário para Professor de Aço | GGL Móveis de Aço",
        seoDescription:
          "Armário de aço para sala dos professores e escolas. Fabricação própria da GGL em Ponta Grossa-PR, com atendimento a escolas e órgãos públicos. Peça orçamento.",
        models: [
          {
            name: "Professor",
            scale: { height: "1980 mm", width: "900 mm", depth: "400 mm" },
          },
        ],
        images: ["/assets/products/cabinets/professor.png"],
      },
      {
        name: "Armário de Ferramentas",
        slug: "armario-de-ferramentas",
        description: "Armário de aço para guardar ferramentas em oficinas, manutenção e garagens.",
        related: [{ label: "Armário para Garagem G 120", href: "/produtos/armarios-garagem/g-120" }],
        models: [
          {
            name: "Armário de Ferramentas",
            scale: { height: "2000 mm", width: "1200 mm", depth: "450 mm" },
          },
        ],
        images: ["/assets/products/locker-rooms/ferramentas.png"],
      },
      {
        name: "Armarinho de Limpeza",
        slug: "armario-de-limpeza",
        description: "Armário compacto para armazenar materiais de limpeza.",
        models: [
          {
            name: "Armarinho de Limpeza",
            scale: { height: "1900 mm", width: "500 mm", depth: "420 mm" },
          },
        ],
        images: ["/assets/products/locker-rooms/armarinho-limpeza.jpg"],
      },
    ],
  },
  {
    title: "Arquivos",
    slug: "arquivos",
    products: [
      {
        name: "A-R4",
        slug: "a-r4",
        description: descriptionOf("arquivos"),
        models: [
          {
            name: "A-R4",
            scale: { height: "1340 mm", width: "470 mm", depth: "710 mm" },
          },
        ],
        images: [
          "/assets/products/files/ar4.png",
          "/assets/products/files/trilho-telescopico.png",
          "/assets/products/files/nylon.png",
        ],
      },
      {
        name: "GAM-5",
        slug: "gam-5",
        description: descriptionOf("arquivos"),
        models: [
          {
            name: "GAM-5",
            scale: { height: "1340 mm", width: "490 mm", depth: "710 mm" },
          },
        ],
        images: ["/assets/products/files/gam-5.png"],
      },
      {
        name: "GAM-6",
        slug: "gam-6",
        description: descriptionOf("arquivos"),
        models: [
          {
            name: "GAM-6",
            scale: { height: "1340 mm", width: "560 mm", depth: "710 mm" },
          },
        ],
        images: ["/assets/products/files/gam-6.png"],
      },
      {
        name: "GAM-7",
        slug: "gam-7",
        description: descriptionOf("arquivos"),
        models: [
          {
            name: "GAM-7",
            scale: { height: "1340 mm", width: "490 mm", depth: "710 mm" },
          },
        ],
        images: ["/assets/products/files/gam-7.png"],
      },
      {
        name: "GAM-8",
        slug: "gam-8",
        description: descriptionOf("arquivos"),
        models: [
          {
            name: "GAM-8",
            scale: { height: "1340 mm", width: "400 mm", depth: "710 mm" },
          },
        ],
        images: ["/assets/products/files/gam-8.png"],
      },
      {
        name: "GAM-10",
        slug: "gam-10",
        description: descriptionOf("arquivos"),
        models: [
          {
            name: "GAM-10",
            scale: { height: "1340 mm", width: "560 mm", depth: "710 mm" },
          },
        ],
        images: ["/assets/products/files/gam-10.png"],
      },
      {
        name: "Arquivos Mapoteca",
        slug: "mapoteca",
        description: descriptionOf("arquivos"),
        models: [
          {
            name: "Arquivos Mapoteca",
            scale: { height: "750 mm", width: "1000 mm", depth: "800 mm" },
          },
        ],
        images: ["/assets/products/files/mapoteca.png"],
      },
    ],
  },
  {
    title: "Estantes Convencionais",
    slug: "estantes-convencionais",
    category: "estantes-convencionais",
    products: [
      {
        name: "Modelos PR",
        slug: "pr",
        description: descriptionOf("estantes-convencionais"),
        models: [
          {
            name: "PR-30",
            scale: { height: "1980 mm", width: "920 mm", depth: "300 mm" },
          },
          {
            name: "PR-42",
            scale: { height: "1980 mm", width: "920 mm", depth: "420 mm" },
          },
          {
            name: "PR-60",
            scale: { height: "1980 mm", width: "920 mm", depth: "600 mm" },
          },
        ],
        images: ["/assets/products/shelves/estante.png"],
      },
    ],
  },
  {
    title: "Estantes Armazenagem",
    slug: "estantes-armazenagem",
    category: "estantes-armazenagem",
    products: [
      {
        name: "Modelos Armazenagem",
        slug: "encaixe",
        description: descriptionOf("estantes-armazenagem"),
        seoTitle: "Estante de Aço de Encaixe para Armazenagem | GGL",
        seoDescription:
          "Estante de aço de encaixe com prateleiras para armazenagem de material pesado em depósitos e indústrias. Fabricação própria em Ponta Grossa-PR. Orçamento.",
        models: [
          {
            name: "Estante Encaixe",
            scale: { height: "2000 mm", width: "1600 mm", depth: "550 mm" },
          },
          {
            name: "Estante Encaixe",
            scale: { height: "1980 mm", width: "910 mm", depth: "550 mm" },
          },
        ],
        images: ["/assets/products/shelves/encaixe.png"],
      },
    ],
  },
  {
    title: "Biblioteca Encaixe",
    slug: "biblioteca-encaixe",
    category: "biblioteca-encaixe",
    products: [
      {
        name: "Linha EDE",
        slug: "linha-ede",
        description:
          "Movéis focados em armazenar livros e revistas em bibliotecas contruídas para encaixe",
        models: [
          {
            name: "EDE 1010",
            scale: { height: "2000 mm", width: "1000 mm", depth: "580 mm" },
          },
          {
            name: "ESE 1020",
            scale: { height: "2000 mm", width: "1000 mm", depth: "300 mm" },
          },
          {
            name: "ERE 1030",
            scale: { height: "2000 mm", width: "1000 mm", depth: "440 mm" },
          },
          {
            name: "Estante Infantil",
            scale: { height: "1200 mm", width: "1000 mm", depth: "300 mm" },
          },
        ],
        images: [
          "/assets/products/shelves/ede1100.png",
          "/assets/products/shelves/ese.png",
          "/assets/products/shelves/ere.png",
          "/assets/products/shelves/estante_baixa.png",
        ],
      },
      {
        name: "Linha Estantes Trapezoidal",
        slug: "linha-estantes-trapezoidal",
        description:
          "Movéis focados em armazenar livros e revistas em bibliotecas contruídas para encaixe",
        models: [
          {
            name: "Estante Revista 1090",
            scale: { height: "2000 mm", width: "1000 mm", depth: "580 mm" },
          },
          {
            name: "Estante Simples 1100",
            scale: { height: "1980 mm", width: "1000 mm", depth: "300 mm" },
          },
          {
            name: "Estante Gaveta 1110",
            scale: { height: "2000 mm", width: "1000 mm", depth: "580 mm" },
          },
          {
            name: "Estante Dupla 1100",
            scale: { height: "2000 mm", width: "1000 mm", depth: "580 mm" },
          },
        ],
        images: [
          "/assets/products/shelves/estante_livro.png",
          "/assets/products/shelves/estante_prateleira.png",
          "/assets/products/shelves/estante_gaveta.png",
          "/assets/products/shelves/gaveta_1100.png",
        ],
      },
    ],
  },
  {
    title: "Armários Especiais",
    slug: "armarios-especiais",
    category: "armarios-especiais",
    products: [
      {
        name: "Armário Guarda-Volumes",
        slug: "armario-guarda-volumes",
        description:
          "Armário guarda-volumes em aço com 6 compartimentos individuais, ideal para armazenamento seguro de pertences em ambientes corporativos, escolares ou industriais.",
        models: [
          {
            name: "Armário Guarda-Volumes",
            scale: { height: "1450 mm", width: "600 mm", depth: "450 mm" },
          },
        ],
        images: ["/assets/products/cabinets/guarda-volumes.png"],
      },
      {
        name: "Armário para celular",
        slug: "armario-para-celular",
        description: "Armário para guardar celular.",
        models: [
          {
            name: "Armário Celular",
            scale: { height: "1000 mm", width: "800 mm", depth: "200 mm" },
          },
        ],
        images: ["/assets/products/cabinets/porta_celular.png"],
      },
    ],
  },
  {
    title: "Biblioteca Encaixe Coluna",
    slug: "encaixe-coluna",
    category: "encaixe-coluna",
    products: [
      {
        name: "Linha PR",
        slug: "linha-pr",
        description:
          "Movéis focados em armazenar livros e revistas em bibliotecas contruídas para encaixe",
        models: [
          {
            name: "ED 10 PR",
            scale: { height: "1980 mm", width: "1000 mm", depth: "580 mm" },
          },
          {
            name: "ES 6 PR",
            scale: { height: "1980 mm", width: "1000 mm", depth: "320 mm" },
          },
          {
            name: "ER 6 PR",
            scale: { height: "1980 mm", width: "1000 mm", depth: "420 mm" },
          },
        ],
        images: [
          "/assets/products/shelves/ed10.png",
          "/assets/products/shelves/es6pr.png",
          "/assets/products/shelves/er6pr.png",
        ],
      },
    ],
  },
  {
    title: "Porta Pallet",
    slug: "porta-pallet",
    category: "porta-pallet",
    products: [
      {
        name: "Porta Pallet 500kg",
        slug: "mini-porta-pallet",
        badge: "Novo!",
        description:
          "Estrutura robusta para armazenagem eficiente, ideal para organização de cargas paletizadas em espaços compactos.",
        models: [
          {
            name: "Porta Pallet 500kg",
            scale: { height: "2000 mm", width: "1800 mm", depth: "800 mm" },
          },
        ],
        images: ["/assets/products/shelves/mini-porta-pallet.png"],
      },
    ],
  },
  {
    title: "Gondolas",
    slug: "gondolas",
    products: [
      {
        name: "Modelos",
        slug: "modelos",
        description: descriptionOf("gondolas"),
        models: [
          {
            name: "Centro",
            scale: { height: "1700 mm", width: "1115 mm", depth: "800 mm" },
          },
          {
            name: "Parede",
            scale: { height: "1700 mm", width: "1115 mm", depth: "400 mm" },
          },
        ],
        images: [
          "/assets/products/gondolas/gondola.png",
          "/assets/products/gondolas/parede.png",
        ],
      },
    ],
  },
  {
    title: "Deslizantes",
    slug: "deslizantes",
    products: [
      {
        name: "Deslizante Inicial",
        slug: "deslizante-inicial",
        allBold: true,
        description: descriptionOf("deslizantes"),
        models: [
          {
            name: "Simples Face",
            scale: { height: "2250 mm", width: "1050 mm", depth: "430 mm" },
          },
          {
            name: "Dupla Face",
            scale: { height: "2250 mm", width: "1050 mm", depth: "860 mm" },
          },
        ],
        images: [
          "/assets/products/sliders/deslizante.png",
          "/assets/products/sliders/deslizante-2.jpeg",
        ],
      },
    ],
  },
  {
    title: "Armários para Garagem",
    slug: "armarios-garagem",
    products: [
      {
        name: "G 120",
        slug: "g-120",
        description:
          "Armário de aço para garagem com 2 portas de correr ventiladas, fechadura com chave e prateleiras internas.",
        seoTitle: "Armário para Garagem de Aço G 120, Portas de Correr | GGL",
        seoDescription:
          "Armário para garagem G 120 em aço, com 2 portas de correr ventiladas, fechadura com chave e prateleiras. 1,20 m de largura. Fabricação própria. Orçamento.",
        longDescription:
          "O G 120 é o armário de aço para garagem da GGL. As 2 portas de correr não ocupam espaço ao abrir, o que ajuda em garagens apertadas, e as lâminas ventiladas deixam o ar circular. Tem fechadura com chave e prateleiras internas para organizar ferramentas, produtos de limpeza, equipamentos e pertences. Também atende depósitos e oficinas.",
        specs: [
          { label: "Portas", value: "2 portas de correr com lâminas ventiladas" },
          { label: "Fechamento", value: "Fechadura com chave" },
          { label: "Interior", value: "Prateleiras internas" },
          { label: "Medidas", value: "2000 mm (A) x 1200 mm (L) x 500 mm (P)" },
          { label: "Material", value: "Aço com pintura" },
        ],
        related: [{ label: "Armário de aço para ferramentas", href: "/produtos/armarios/armario-de-ferramentas" }],
        models: [
          {
            name: "G 120",
            scale: { height: "2000 mm", width: "1200 mm", depth: "500 mm" },
          },
        ],
        images: [
          "/assets/products/garage/g120-1.png",
          "/assets/products/garage/g120-2.png",
        ],
      },
    ],
  },
];
