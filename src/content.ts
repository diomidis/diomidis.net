export interface ExternalLink {
  label: string;
  displayUrl: string;
  href: string;
}

export interface SkillGroup {
  area: string;
  items: string;
}

export interface ExperienceItem {
  role: string;
  dates: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  dates: string;
  institution: string;
}

export const SITE_CONTENT = {
  name: 'Diomidis Anadiotis',
  title: 'Senior Software Engineer',
  location: 'London, UK',
  email: 'info@diomidis.net',
  intro: [
    'I’m a senior software engineer in London, working on online booking and real-time availability for automotive aftersales. Most of my time goes into C#/.NET systems on Azure, working directly with product, UX and business teams.',
    'I like staying close to the people who have the problem, and lately I’ve been spending more time on what data and AI can do for large retail and financial services businesses.',
  ],
  links: [
    {
      label: 'GitHub',
      displayUrl: 'github.com/diomidis',
      href: 'https://github.com/diomidis',
    },
    {
      label: 'LinkedIn',
      displayUrl: 'linkedin.com/in/diomidis-anadiotis',
      href: 'https://www.linkedin.com/in/diomidis-anadiotis/',
    },
  ] as ExternalLink[],
  cv: {
    intro: [
      'Software engineer at Europe’s largest independent automotive company, building event-driven microservices in C#/.NET, CQRS and Azure.',
      'I co-lead engineering work across teams, mentor developers, and build full-stack customer experiences across complex product catalogues. A large part of my work is moving legacy systems onto cloud-native architectures while keeping customer, internal and integration applications running.',
    ],
    experience: [
      {
        role: 'Senior Software Engineer',
        dates: 'Jan 2025 – Present',
        bullets: [
          'Co-led the modernisation of the customer-facing booking platform, serving 220k monthly active users. Customer journey conversion improved by 17%, contributing to more than £15M in annual digital revenue growth.',
          'Owned the availability feature that shows real-time appointment slots based on product catalogue availability. Page bounces fell by 35–50% and bookings rose by 18.5% (3k additional bookings in 6 weeks), with a further 7% conversion gain from data-driven UX changes, all at sub-second response times.',
          'Designed and implemented event-driven microservices using CQRS with MediatR, .NET 8 and Azure Service Bus, handling more than 50,000 daily transactions with heavy background processing. Set up distributed caching with Redis and auto-scaling in Kubernetes for peak loads.',
          'Contributed heavily to the real-time inventory synchronisation system managing 10k products across 200+ locations. Refactored the legacy event-sourced availability engine, migrating from EventStore to Service Bus, to keep availability accurate across web, mobile and in-store channels.',
          'Mentored junior engineers in SOLID principles, TDD, refactoring, greenfield development and cloud architecture. Worked directly with product owners, UX designers, QA and business stakeholders.',
        ],
      },
      {
        role: 'Software Engineer',
        dates: 'Dec 2021 – Jan 2025',
        bullets: [
          'Proposed, designed and migrated a third-party integration from resource-intensive database jobs and stored procedures to an event processing application, processing millions of records 5x faster and adding full auditing. Built with Hangfire for scheduling and MassTransit for messaging, with configuration-driven support for direct database or service bus integration, error handling and concurrent-run prevention.',
          'Designed and developed RESTful APIs for React frontends and department-wide internal applications using a layered architecture. Built reusable component libraries and maintained Swagger/OpenAPI documentation.',
          'Designed and optimised SQL Server schemas and persistence for unstructured availability and product data. Indexing and query optimisation cut database response times by up to 60%.',
        ],
      },
      {
        role: 'Associate Software Engineer',
        dates: 'Dec 2019 – Dec 2021',
        bullets: [
          'Wrote test suites with NUnit and Cypress, and automated testing with TestContainers across 20+ microservices and legacy codebases. Worked test-first from business requirements to production code wherever possible.',
          'Delivered small and medium features with UX/UI, product and business stakeholders. Found refactoring opportunities in legacy codebases, and took part in tech development days, hackathons and knowledge-sharing sessions.',
        ],
      },
      {
        role: 'Systems Analyst',
        dates: 'Dec 2017 – Dec 2019',
        bullets: [
          'Analysed and modelled complex business domains, turning requirements into technical specifications. Worked with the aftersales development team on product lifecycle management and customer journey improvements.',
        ],
      },
      {
        role: 'IT Systems Engineer',
        dates: 'Feb 2012 – Jan 2015',
        bullets: [
          'Managed cloud infrastructure and automated deployments with PowerShell and Bash. Administered Windows and Linux servers and SQL Server environments for high-availability applications.',
        ],
      },
    ] as ExperienceItem[],
    research: {
      role: 'Research Assistant in Cognitive Computing',
      dates: 'Jan 2015 – Sep 2015',
      institution: 'City Unity College · Athens, Greece',
      bullets: [
        'Assisted Dr Markos Kyritsis, senior researcher and lecturer, with research into how people solve the Euclidean travelling salesperson problem.',
        'Developed the research software, using an EyeTribe eye tracker to capture cognitive processes in real time.',
        'Ran selective attention experiments and analysed the data in R, building visualisations and models in an interdisciplinary team.',
      ],
      citation:
        'Kyritsis, M., Blathras, G., Gulliver, S. and Varela, V.-A. (2017). Sense of direction and conscientiousness as predictors of performance in the Euclidean travelling salesman problem. Heliyon, 3(11), e00461.',
      doiLabel: 'doi:10.1016/j.heliyon.2017.e00461',
      doiUrl: 'https://doi.org/10.1016/j.heliyon.2017.e00461',
    },
    education: [
      {
        degree: 'MSc in Information Technology',
        dates: 'Sep 2016 – Sep 2017',
        institution: 'University of Glasgow · Glasgow, UK',
      },
      {
        degree: 'BSc in Information Systems – Systems Engineering (ABET accredited)',
        dates: 'Sep 2011 – Jun 2016',
        institution: 'City University of Seattle · Seattle, USA',
      },
    ] as EducationItem[],
    skills: [
      {
        area: 'Languages and backend',
        items: 'C#, .NET 6/8, .NET Framework, .NET Standard, R',
      },
      {
        area: 'Frontend and web',
        items: 'React, TypeScript, JavaScript (ES6+), Redux, Next.js, HTML, CSS',
      },
      {
        area: 'Architecture',
        items:
          'Microservices, CQRS, event sourcing, domain-driven design, event-driven architecture',
      },
      {
        area: 'Azure',
        items: 'Functions, Service Bus, App Services, Application Insights, DevOps Pipelines',
      },
      {
        area: 'Data storage',
        items: 'SQL Server, MySQL, RavenDB, EventStore, Redis, Entity Framework',
      },
      {
        area: 'Messaging and APIs',
        items: 'Azure Service Bus, MassTransit, RabbitMQ, Kafka, REST, GraphQL, gRPC',
      },
      {
        area: 'DevOps and infrastructure',
        items: 'Docker, Kubernetes, Terraform, Jenkins, Azure DevOps, GitHub Actions',
      },
      {
        area: 'Testing',
        items: 'TDD, unit and integration testing, Cypress, performance testing',
      },
      {
        area: 'Observability',
        items: 'New Relic, Application Insights, ELK Stack, distributed tracing',
      },
    ] as SkillGroup[],
    volunteering:
      'openSUSE Project Advocate (2010–2014), promoting the distribution across Greece and Europe through translation, documentation and bug fixing. Volunteered at FOSDEM (2011–2014) and hosted the Novell SUSE booth at LinuxCon Europe 2012.',
  },
};
