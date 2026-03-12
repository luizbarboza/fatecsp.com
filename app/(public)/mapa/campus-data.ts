export type BuildingData = {
    name: string
    color: string
    description: string
    floors: { level: string; items: string[] }[]
}

export const campusData: Record<string, BuildingData> = {
    oscar: {
        name: "Edifício Oscar Machado", color: "text-indigo-700",
        description: "Gestão operacional, transportes do campus e Administração.",
        floors: [
            { level: "Instalações", items: [
                "Diretoria de Serviços Operacionais e Vigilância",
                "Departamento de Transportes e Obras de Terra e Pavimentação (Atende curso: Estradas)",
                "Sala de Aula: 07"
            ]}
        ]
    },
    paula: {
        name: "Edifício Paula Souza", color: "text-gray-800",
        description: "Centro acadêmico estudantil.",
        floors: [
            { level: "Subsolo", items: ["Centro Acadêmico XXIII de Abril (CA)"] }
        ]
    },
    santhiago: {
        name: "Edifício Santhiago", color: "text-yellow-700",
        description: "Secretaria, Biblioteca central e departamentos de TI e Eletrônica.",
        floors: [
            { level: "Térreo", items: [
                "Sala de Estudos da Biblioteca",
                "Biblioteca - acervo",
                "Seção de Ativ. Auxiliares (Achados e Perdidos)",
                "Secretaria de Alunos e Ex-Alunos"
            ]},
            { level: "1º Andar", items: [
                "Departamento de Sistemas de Informação (DII) — Atende: Análise e Desenvolvimento de Sistemas",
                "Departamento de Ensino Geral (DEG) — Atende: Materiais e Instalações Elétricas",
                "Departamento de Sistemas Eletrônicos (DSE) — Atende: Eletrônica Industrial e Microeletrônica",
                "Salas de Aulas: 11S / 12S / 13S / 14S"
            ]},
            { level: "2º Andar", items: [
                "Salas de Aulas: 21S / 22S",
                "Salas 01 a 09 (LAB INFORMÁTICA - DTI)",
                "Seção de Estágios e Relações Empresariais"
            ]},
            { level: "3º Andar", items: [
                "Salas de Aulas: 30S / 31S / 32S / 33S / 34S / 35S / 36S"
            ]}
        ]
    },
    blocoA: {
        name: "Bloco A", color: "text-yellow-700",
        description: "Bloco principal de aulas.",
        floors: [
            { level: "Subsolo", items: ["Laboratórios de Mecânica"] },
            { level: "Térreo", items: [
                "Saguão de convivência",
                "Departamento de Edifícios (EDIF) — Atende: Edifícios"
            ]},
            { level: "1º Andar", items: ["Salas de Aulas: 11A / 12A / 13A / 14A / 15A / 16A / 17A / 18A / 18A1 / 19A"] },
            { level: "2º Andar", items: [
                "Departamento de Mecânica (MEC) — Atende: Processos de Produção e Projetos",
                "Salas de Aulas: 21A / 22A / 23A / 24A / 25A / 26A / 27A / 29A"
            ]},
            { level: "3º Andar", items: [
                "Departamento de Soldagem (SOLDA) — Atende: Soldagem",
                "Departamento de Hidráulica e Saneamento (HID) — Atende: Hidráulica e Saneamento Ambiental",
                "Salas de Aulas: 31A / 32A / 33A / 34A / 35A / 36A / 37A / 38A"
            ]},
            { level: "4º Andar", items: [
                "Departamento de Mecânica de Precisão (MEC PREC) — Atende: Mecânica de Precisão",
                "Salas de Aulas: 41A / 42A / 45A / 49A"
            ]},
            { level: "5º Andar", items: ["Salas de Aulas: 51A / 52A / 53A / 54A / 55A / 56A / 57A / 58A"] },
            { level: "6º Andar", items: [
                "Departamento de Automação de Escritório e Turismo (DAESTUR)",
                "Atende: Secretariado e Ass. Internacional, Automação de Escrit. e Secretariado, Gestão de Turismo"
            ]}
        ]
    },
    blocoB: {
        name: "Bloco B", color: "text-pink-700",
        description: "Bloco central de aulas, conectado ao Bloco A.",
        floors: [
            { level: "Subsolo", items: ["Laboratórios de Mecânica"] },
            { level: "Térreo", items: [
                "Saguão de convivência",
                "Departamento de Edifícios (EDIF) — Atende: Edifícios"
            ]},
            { level: "1º Andar", items: ["Salas de Aulas: 11B / 13B / 14B / 17B / 18B / 19B"] },
            { level: "2º Andar", items: ["Salas de Aulas: 21B / 23B / 24B / 28B / 29B (LAB DE CAD EDIF)"] },
            { level: "3º Andar", items: ["Salas de Aulas: 31B / 33B / 34B / 37B / 38B"] },
            { level: "4º Andar", items: ["Salas de Aulas: 41B"] },
            { level: "5º Andar", items: ["Salas de Aulas: 51B / 52B / 53B / 54B / 55B / 56B / 57B / 58B / 59B"] },
            { level: "6º Andar", items: ["Salas de Aulas: 620B", "Diretoria da Fatec-SP"] }
        ]
    },
    blocoCD: {
        name: "Blocos C e D", color: "text-gray-800",
        description: "Áreas de eventos, convivência e alimentação.",
        floors: [
            { level: "Bloco C", items: ["Anfiteatro", "Quadra Poliesportiva"] },
            { level: "Bloco D", items: ["Cantina", "Restaurante"] }
        ]
    },
    maffei: {
        name: "Edifício Francisco Maffei", color: "text-gray-800",
        description: "Aulas exclusivas do período noturno.",
        floors: [{ level: "Instalações", items: ["Salas de aulas: 22M / 23M / 24M / 25M / 26M / 27M / 28M (somente período noturno)"] }]
    },
    ary: {
        name: "Edifício Ary Torres (ETESP)", color: "text-gray-800",
        description: "Escola Técnica Estadual.",
        floors: [{ level: "Geral", items: ["Instalações da ETESP"] }]
    },
    etec: {
        name: "ETEC SP", color: "text-gray-800",
        description: "Escola Técnica localizada no complexo.",
        floors: [{ level: "Geral", items: ["Aulas e laboratórios da ETEC"] }]
    },
    blocoj: {
        name: "Bloco J", color: "text-gray-800",
        description: "Administração Fatec Júnior e Ambulatório.",
        floors: [{ level: "Geral", items: ["AD FATEC", "Fatec Júnior", "Ambulatório"] }]
    },
    garagem: {
        name: "Garagem e Almoxarifado", color: "text-gray-800",
        description: "Área de serviços operacionais.",
        floors: [{ level: "Geral", items: ["Garagem", "Almoxarifado"] }]
    },
    labs: {
        name: "Laboratórios e Oficinas", color: "text-gray-800",
        description: "Faixa de laboratórios localizada na extremidade superior do campus.",
        floors: [{ level: "Geral", items: ["Lab. e Oficina", "Laboratórios Gerais", "Topografia (TOP)", "Sanitários (WC)", "Marcenaria"] }]
    },
    pos: {
        name: "Pós-Graduação", color: "text-gray-800",
        description: "Área destinada aos cursos de Pós-Graduação da FATEC-SP.",
        floors: [{ level: "Geral", items: ["Secretaria", "Salas de Aula", "Laboratórios de Pós"] }]
    },
    prefeitura: {
        name: "Prédio da Prefeitura", color: "text-gray-600",
        description: "Instalações externas à administração direta da FATEC.",
        floors: [{ level: "Geral", items: ["Área restrita/externa"] }]
    }
}

export const normalizeText = (text: string) =>
    text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
