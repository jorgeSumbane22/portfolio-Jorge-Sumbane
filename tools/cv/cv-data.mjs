/*
 * ==========================================================
 *  DADOS DO CURRÍCULO — fonte única (PT + EN)
 * ==========================================================
 *  Tudo o que aparece em cv.html e nos PDFs (assets/cv/*.pdf) vem daqui.
 *  Depois de alterar este ficheiro, gere tudo de novo:
 *      node tools/cv/build-cv.mjs
 *
 *  Regra: só informação verdadeira e confirmada.
 * ==========================================================
 */

export const SITE = 'https://jorgesumbane22.github.io/portfolio-Jorge-Sumbane/';

export const person = {
    name: 'Jorge Lourenço Sumbane',
    title: {
        pt: 'Desenvolvedor de Software',
        en: 'Software Developer'
    },
    tagline: {
        pt: 'Finalista de Informática de Sistemas com foco em Desenvolvimento de Software',
        en: 'Final-year Information Systems student focused on Software Development'
    },
    location: { pt: 'Bairro Mavalane-A, Maputo, Moçambique', en: 'Mavalane-A, Maputo, Mozambique' },
    email: 'jsumbane22@gmail.com',
    phone: '+258 84 587 2347',
    phoneHref: 'tel:+258845872347',
    linkedin: 'https://www.linkedin.com/in/jorge-sumbane-sumbane-174478320/',
    github: 'https://github.com/jorgeSumbane22',
    portfolio: SITE,
    photo: 'assets/img/profile-400.webp'
};

export const summary = {
    pt: 'Desenvolvedor de Software e finalista de Informática de Sistemas no ISCIM, em Maputo. '
      + 'Desenvolvi aplicações web completas nas áreas de gestão, comércio, desporto e agricultura, com PHP, Laravel, MySQL, JavaScript e Java. '
      + 'Valorizo a segurança, a qualidade do código e soluções simples de usar.',
    en: 'Software developer and final-year Information Systems student at ISCIM, Maputo. '
      + 'I have built complete web applications for management, commerce, sports and agriculture, using PHP, Laravel, MySQL, JavaScript and Java. '
      + 'I value security, code quality and solutions that are easy to use.'
};

/* Experiência profissional — vazia de propósito. */
export const experience = [];

/* Atividades académicas. */
export const academic = {
    pt: [
        'Desenvolvi aplicações web completas em PHP e MySQL nas disciplinas de programação.',
        'Modelei bases de dados relacionais e implementei a lógica de negócio.',
        'Apliquei segurança web, arquitetura em camadas e controlo de acesso por perfil.',
        'Analisei requisitos e apresentei soluções técnicas em grupo, com Git.'
    ],
    en: [
        'Built complete web applications in PHP and MySQL in programming courses.',
        'Modelled relational databases and implemented business logic.',
        'Applied web security, layered architecture and role-based access control.',
        'Analysed requirements and presented technical solutions in groups, using Git.'
    ]
};

/* Objetivo e disponibilidade. */
export const objective = {
    pt: 'Procuro uma oportunidade em desenvolvimento de software, web ou suporte técnico (presencial, híbrido ou remoto). '
      + 'Disponibilidade imediata.',
    en: 'Seeking an opportunity in software development, web development or technical support (on-site, hybrid or remote). '
      + 'Available immediately.'
};

/* Interesses técnicos. */
export const technicalInterests = {
    pt: ['Desenvolvimento web', 'Arquitetura de software', 'Bases de dados relacionais',
         'Segurança de aplicações', 'APIs e integração de sistemas', 'Boas práticas de código'],
    en: ['Web development', 'Software architecture', 'Relational databases',
         'Application security', 'APIs and systems integration', 'Clean code practices']
};

/* Competências técnicas — 6 grupos. */
export const skills = [
    { group: { pt: 'Front-end', en: 'Front-end' }, items: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'React'] },
    { group: { pt: 'Back-end', en: 'Back-end' }, items: ['PHP 8', 'Laravel', 'Node.js', 'Java', 'Spring Boot', 'Python'] },
    { group: { pt: 'Bases de dados', en: 'Databases' }, items: ['MySQL / MariaDB', 'SQL', 'Modelação relacional', 'Firebase'] },
    { group: { pt: 'Ferramentas', en: 'Tools' }, items: ['Git', 'GitHub', 'GitLab', 'VS Code', 'Composer', 'Maven', 'XAMPP'] },
    {
        group: { pt: 'Arquitetura e engenharia', en: 'Architecture and engineering' },
        items: {
            pt: ['Programação orientada a objetos', 'MVC e arquitetura em camadas', 'APIs JSON',
                 'Controlo de acesso por perfil', 'Transações e idempotência'],
            en: ['Object-oriented programming', 'MVC and layered architecture', 'JSON APIs',
                 'Role-based access control', 'Transactions and idempotency']
        }
    },
    {
        group: { pt: 'Segurança e qualidade', en: 'Security and quality' },
        items: {
            pt: ['CSRF', 'Consultas preparadas', 'Hash de palavras-passe',
                 'Cookies HttpOnly / SameSite', 'Validação de entradas', 'Testes automatizados (PHPUnit)'],
            en: ['CSRF', 'Prepared statements', 'Password hashing',
                 'HttpOnly / SameSite cookies', 'Input validation', 'Automated testing (PHPUnit)']
        }
    }
];

/* Projetos — vazio de propósito. */
export const projects = [];

/* Mantido por compatibilidade. */
const STATUS = {
    online: { pt: 'Online', en: 'Live' },
    done: { pt: 'Concluído', en: 'Completed' },
    ongoing: { pt: 'Em desenvolvimento', en: 'In progress' }
};
export { STATUS };

export const education = [
    {
        degree: { pt: 'Licenciatura em Informática de Sistemas', en: "Bachelor's degree in Information Systems" },
        school: 'Instituto Superior de Comunicação e Imagem de Moçambique (ISCIM)',
        place: 'Maputo',
        period: { pt: '2022 – 2026 · conclusão prevista em 2026', en: '2022 – 2026 · expected graduation 2026' },
        points: {
            pt: [
                'Engenharia de software, análise de sistemas, bases de dados, redes e gestão de projetos.',
                'Programação orientada a objetos, algoritmos e estruturas de dados.'
            ],
            en: [
                'Software engineering, systems analysis, databases, networks and project management.',
                'Object-oriented programming, algorithms and data structures.'
            ]
        },
        pdf: true
    },
    {
        degree: { pt: 'Ensino Secundário — Ciências com Biologia', en: 'Secondary education — Sciences with Biology' },
        school: 'Escola Secundária da Polana',
        place: 'Maputo',
        period: { pt: 'Concluído', en: 'Completed' },
        pdf: false
    }
];

const RL = 'RL System Treinamentos (online)';
const SELF = { pt: 'Autoformação (YouTube)', en: 'Self-study (YouTube)' };

export const courses = [
    {
        name: { pt: 'Java Básico', en: 'Java Fundamentals' },
        topic: { pt: 'programação orientada a objetos', en: 'object-oriented programming' },
        issuer: RL, period: { pt: 'fev. 2025 · 20 h', en: 'Feb 2025 · 20 h' },
        cert: 'assets/img/certificados/java-basico-rlsystem.webp'
    },
    {
        name: { pt: 'Lógica de Programação', en: 'Programming Logic' },
        topic: { pt: 'algoritmos e estruturas de dados', en: 'algorithms and data structures' },
        issuer: RL, period: { pt: 'mar. 2025 · 20 h', en: 'Mar 2025 · 20 h' },
        cert: 'assets/img/certificados/logica-programacao-rlsystem.webp'
    },
    { name: { pt: 'PHP Fundamentals', en: 'PHP Fundamentals' }, topic: { pt: 'desenvolvimento back-end', en: 'back-end development' }, issuer: SELF },
    { name: { pt: 'JavaScript Moderno (ES6+)', en: 'Modern JavaScript (ES6+)' }, topic: { pt: 'DOM e APIs', en: 'DOM and APIs' }, issuer: SELF },
    { name: { pt: 'MySQL', en: 'MySQL' }, topic: { pt: 'modelação e consultas SQL', en: 'data modelling and SQL queries' }, issuer: SELF }
];

/* Formação autodidata. */
export const selfLearning = {
    pt: [
        { name: 'Laravel', detail: 'rotas, Eloquent e middlewares' },
        { name: 'React', detail: 'componentes, estado e APIs' },
        { name: 'Java + Spring Boot', detail: 'APIs REST' },
        { name: 'Git', detail: 'branches e pull requests' },
        { name: 'Segurança web', detail: 'CSRF, XSS e SQL injection' }
    ],
    en: [
        { name: 'Laravel', detail: 'routing, Eloquent and middleware' },
        { name: 'React', detail: 'components, state and APIs' },
        { name: 'Java + Spring Boot', detail: 'REST APIs' },
        { name: 'Git', detail: 'branches and pull requests' },
        { name: 'Web security', detail: 'CSRF, XSS and SQL injection' }
    ]
};

export const languages = [
    { name: { pt: 'Português', en: 'Portuguese' }, level: { pt: 'Língua materna', en: 'Native' } },
    { name: { pt: 'Inglês', en: 'English' }, level: { pt: 'Intermédio', en: 'Intermediate' } },
    { name: { pt: 'Xichangana', en: 'Xichangana' }, level: { pt: 'Oral', en: 'Spoken' } }
];

export const softSkills = {
    pt: ['Resolução de problemas', 'Trabalho em equipa', 'Comunicação', 'Organização',
         'Aprendizagem contínua', 'Proatividade'],
    en: ['Problem solving', 'Teamwork', 'Communication', 'Organisation',
         'Continuous learning', 'Proactivity']
};

export const references = {
    pt: 'Lourenço Duzenta Sumbane — Encarregado de educação · +258 82 422 2320',
    en: 'Lourenço Duzenta Sumbane — Parent / Guardian · +258 82 422 2320'
};
export const labels = {
    pt: {
        summary: 'Perfil profissional', academic: 'Atividades académicas', objective: 'Objetivo e disponibilidade',
        interests: 'Interesses técnicos', experience: 'Experiência profissional', skills: 'Competências técnicas',
        projects: 'Projetos', otherProjects: 'Outros projetos', education: 'Formação académica',
        courses: 'Cursos complementares', selfLearning: 'Formação autodidata',
        languages: 'Idiomas', softSkills: 'Competências pessoais', references: 'Referências',
        tech: 'Tecnologias', contributions: 'Contribuições principais', demo: 'Demonstração', code: 'Código',
        contact: 'Contacto', portfolio: 'Portfólio (projetos)', portfolioCta: 'Ver portfólio de projetos',
        viewCert: 'Certificado'
    },
    en: {
        summary: 'Professional profile', academic: 'Academic activities', objective: 'Objective and availability',
        interests: 'Technical interests', experience: 'Professional experience', skills: 'Technical skills',
        projects: 'Projects', otherProjects: 'Other projects', education: 'Education',
        courses: 'Additional courses', selfLearning: 'Self-directed learning',
        languages: 'Languages', softSkills: 'Soft skills', references: 'References',
        tech: 'Technologies', contributions: 'Key contributions', demo: 'Live demo', code: 'Code',
        contact: 'Contact', portfolio: 'Portfolio (projects)', portfolioCta: 'View project portfolio',
        viewCert: 'Certificate'
    }
};