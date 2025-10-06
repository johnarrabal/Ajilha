const associados = [
    {
        slug: 'pedro-luiz-claus',
        nome: 'Pedro Luiz Claus - Borrachudos tour',
        telefone: '(12) 98124-2789',
        whatsapp: 'https://wa.me/12981242789',
        logo: 'logos/mctour.png',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Castelhanos',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Trilha',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Jipe'
        ],
        descricao: 'Especialista em passeios de jipe por Ilhabela, oferecendo aventuras seguras e sustentáveis. Descubra praias, cachoeiras e trilhas com um guia experiente.',
        cnpj: '14.442.144/0001-05'
    },
    {
        slug: 'jose-mario-pereira',
        nome: 'José Mário Pereira de Amorim - Mariotour locações',
        telefone: '(12) 98802-9098',
        whatsapp: 'https://wa.me/12988029098',
        logo: 'https://via.placeholder.com/300x200?text=Logo+Jose+Mario',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Praia',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Cachoeira',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Mirante'
        ],
        descricao: 'Guia experiente em passeios pela orla e trilhas de Ilhabela, com foco em experiências únicas e preservação ambiental.',
        cnpj: '13.047.962/0001-48'
    },
    {
        slug: 'erivaldo-jose-da-silva-val',
        nome: 'Erivaldo José da silva - Val Turismo Ilhabela',
        telefone: '(12) 99142-9654',
        whatsapp: 'https://wa.me/12991429654',
        logo: 'https://via.placeholder.com/300x200?text=Logo+Erivaldo+Jose',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Aventura',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Natureza',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Jipe'
        ],
        descricao: 'Profissional dedicado a tours personalizados em Ilhabela, enfatizando segurança e sustentabilidade.'
    },
    {
        slug: 'nilton-turismo-ilhabela',
        nome: 'Nilton Turismo Ilhabela',
        telefone: '(12) 99189-7404',
        whatsapp: 'https://wa.me/12991897404',
        logo: 'https://via.placeholder.com/300x200?text=Logo+Nilton',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Praia',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Trilha',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Cachoeira'
        ],
        descricao: 'Especialista em passeios de aventura, com anos de experiência explorando as belezas de Ilhabela.',
        cnpj: '31.393.410/0001-73'
    },
    {
        slug: 'cicero-nilton-leonel-cavalcante-capitao-caverna',
        nome: 'Cícero Nilton Leonel Cavalcante - Capitão caverna',
        telefone: '(11) 99692-3975',
        whatsapp: 'https://wa.me/11996923975',
        logo: 'https://via.placeholder.com/300x200?text=Logo+Cicero+Nilton',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Offroad',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Paisagem',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Grupo'
        ],
        descricao: 'Guia aventureiro conhecido como Capitão Caverna, especialista em rotas desafiadoras em Ilhabela.',
        cnpj: '29.279.737/0001-77'
    },
    {
        slug: 'vanderlei-mira-maia-turismo-em-ilhabela',
        nome: 'Vanderlei Mira Maia - TURISMO EM ILHABELA',
        telefone: '(11) 96719-7870',
        whatsapp: 'https://wa.me/11967197870',
        logo: 'https://via.placeholder.com/300x200?text=Logo+Vanderlei',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Mirante',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Jipe',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Praia'
        ],
        descricao: 'Profissional com paixão pelo turismo em Ilhabela, oferecendo passeios inesquecíveis.',
        cnpj: '49.616.856/0001-85'
    },
    {
        slug: 'elismarque-valentim-da-silva-sallet-tour',
        nome: 'Elismarque Valentim da Silva - Sallet Tour',
        telefone: '(12) 99145-0905',
        whatsapp: 'https://wa.me/12991450905',
        logo: 'https://via.placeholder.com/300x200?text=Logo+Elismarque',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Cachoeira',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Trilha',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Aventura'
        ],
        descricao: 'Especialista em tours sustentáveis, revelando os segredos naturais de Ilhabela.',
        cnpj: '19.064.257/0001-35'
    },
    {
        slug: 'ilhabela-jeep-tour',
        nome: 'Ilhabela Jeep Tour',
        telefone: '(12) 99164-5733',
        whatsapp: 'https://wa.me/12991645733',
        logo: 'https://via.placeholder.com/300x200?text=Logo+Ilhabela+Jeep',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Jeep',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Paisagem',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Grupo'
        ],
        descricao: 'Passeios de jeep clássicos por Ilhabela, com foco em diversão e descoberta.',
        cnpj: '11.949.812/0001-02'
    },
    {
        slug: 'ilhaeco-passeios-e-aventuras',
        nome: 'Ilhaeco Passeios e Aventuras',
        telefone: '(12) 99149-6412',
        whatsapp: 'https://wa.me/12991496412',
        logo: 'https://via.placeholder.com/300x200?text=Logo+Ilhaeco',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Eco+Tour',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Natureza',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Aventura'
        ],
        descricao: 'Tours ecológicos e aventuras sustentáveis em Ilhabela.',
        cnpj: '02.346.668/0001-10'
    },
    {
        slug: 'anderson-nastri-nastri-turismo',
        nome: 'Anderson Nastri - Nastri Turismo',
        telefone: '(12) 99183-1313',
        whatsapp: 'https://wa.me/12991831313',
        logo: 'https://via.placeholder.com/300x200?text=Logo+Anderson',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Praia',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Trilha',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Jipe'
        ],
        descricao: 'Guia especializado em experiências personalizadas de turismo em Ilhabela.',
        cnpj: '36.007.648/0001-37'
    },
    {
        slug: 'gustavo-silva-santos-gpadventure',
        nome: 'Gustavo Silva Santos - GPADVENTURE',
        telefone: '(12) 99188-2278',
        whatsapp: 'https://wa.me/12991882278',
        logo: 'https://via.placeholder.com/300x200?text=Logo+Gustavo',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Aventura',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Offroad',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Paisagem'
        ],
        descricao: 'Aventuras extremas e passeios de jipe com foco em adrenalina em Ilhabela.'
    },
    {
        slug: 'mario-antonio-silvani-ilha-mario-tour',
        nome: 'Mario Antônio Silvani - Ilha Mario tour',
        telefone: '(11) 94780-2407',
        whatsapp: 'https://wa.me/11947802407',
        logo: 'https://via.placeholder.com/300x200?text=Logo+Mario+Antonio',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Tour',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Praia',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Cachoeira'
        ],
        descricao: 'Tours personalizados pela ilha, com ênfase em história e natureza.',
        cnpj: '30.000.153/0001-08'
    },
    {
        slug: 'marlene-prado-morilhas-silvani-m-bela-turismo',
        nome: 'Marlene Prado Morilhas Silvani - M.Bela Turismo',
        telefone: '(12) 98128-2263',
        whatsapp: 'https://wa.me/12981282263',
        logo: 'https://via.placeholder.com/300x200?text=Logo+Marlene',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Bela+Vista',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Trilha',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Grupo'
        ],
        descricao: 'Passeios focados em bem-estar e beleza natural de Ilhabela.',
        cnpj: '37.903.089/0001-06'
    },
    {
        slug: 'wendel-oliveira-cortez-wendel-tour',
        nome: 'WENDEL OLIVEIRA CORTEZ - WENDEL TOUR',
        telefone: '(12) 98128-2263',
        whatsapp: 'https://wa.me/12981282263',
        logo: 'https://via.placeholder.com/300x200?text=Logo+Wendel',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Tour',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Aventura',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Natureza'
        ],
        descricao: 'Tours dinâmicos e personalizados para explorar Ilhabela de jipe.',
        cnpj: '12.055.001/0001-12'
    },
    {
        slug: 'miron-nicholas-kluka-miron-jipe-4x4',
        nome: 'Miron Nicholas Kluka - Miron jipe 4x4',
        telefone: '(12) 98132-0665',
        whatsapp: 'https://wa.me/12981320665',
        logo: '../logos500x500/miron.png',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+4x4',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Offroad',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Paisagem'
        ],
        descricao: 'Especialista em veículos 4x4 para aventuras radicais em Ilhabela.',
        cnpj: '11.937.374/0001-54'
    },
    
    {
        slug: 'Nilton-turismo-ilhabela',
        nome: 'Nilton Turismo Ilhabela',
        telefone: '(12) 99189-7404',
        whatsapp: 'https://wa.me/12991897404',
        logo: '../logos500x500/Nilton.png',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+4x4',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Offroad',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Paisagem'
        ],
        descricao: 'Seu guia de passeios em Ilhabela.',
        cnpj: '31.393.410/0001-73'
    },
    {
        slug: 'marcus-cesar-mc-tour',
        nome: 'Marcus César - MC TOUR',
        telefone: '(12) 99104-4555',
        whatsapp: 'https://wa.me/12991044555',
        logo: '../logos500x500/mctour.png',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Tour',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Praia',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Mirante'
        ],
        descricao: 'Passeios em Ilhabela.',
        cnpj: '42.318.296/0001-33'
    },
    {
        slug: 'denilson-martins-de-lima-overland-passeios',
        nome: 'Denílson Martins de Lima - OVERLAND PASSEIOS',
        telefone: '(12) 99704-0169',
        whatsapp: 'https://wa.me/12997040169',
        logo: '../logos500x500/overland.png',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Overland',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Trilha',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Aventura'
        ],
        descricao: 'Passeios overland para explorar Ilhabela.',
        cnpj: '31.977.662/0001-40'
    },
    {
        slug: 'jordana-de-castro-assis-pessanha-da-silva-rotadomaroffroad',
        nome: 'Jordana de Castro Assis Pessanha da Silva - ROTADOMAROFFROAD',
        telefone: 'Contato via AJILHA',
        whatsapp: null,
        logo: 'https://via.placeholder.com/300x200?text=Logo+Jordana',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Offroad',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Mar',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Rota'
        ],
        descricao: 'Apaixonada por rotas off-road no mar e terra em Ilhabela. Contato via AJILHA para mais informações.',
        cnpj: '19.256.719/0001-16'
    },
    {
        slug: 'marta-marcolino-restani-saude-plenaturismo',
        nome: 'Marta Marcolino Restani - Saúde PlenaTurismo',
        telefone: 'Contato via AJILHA',
        whatsapp: null,
        logo: 'https://via.placeholder.com/300x200?text=Logo+Marta',
        galeria: [
            'https://via.placeholder.com/400x300?text=Foto+1+-+Saude+Plena',
            'https://via.placeholder.com/400x300?text=Foto+2+-+Bem+Estar',
            'https://via.placeholder.com/400x300?text=Foto+3+-+Natureza'
        ],
        descricao: 'Tours focados em saúde e bem-estar integrados à natureza de Ilhabela. Contato via AJILHA para mais informações.'
    }
];