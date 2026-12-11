// Master Services Data for Nexxtechs Service Pages
export const servicesData: Record<string, any> = {
  "ai-consulting": {
    id: "ai-consulting",
    slug: "ai-consulting",
    seoTitle: "AI Consulting Services for Business Automation & Growth | Nexxtechs",
    metaDescription: "Build a practical AI roadmap with strategy, use-case discovery, automation, governance, and implementation guidance from Nexxtechs.",
    keywords: ["AI consulting services", "enterprise AI consulting", "AI strategy consulting", "generative AI consulting", "AI automation services", "AI implementation company"],
    category: "AI & Automation",
    title: "AI Consulting",
    tagline: "Move from AI experimentation to measurable enterprise impact.",
    heroIntro: "AI is most valuable when it solves a measurable business problem. Nexxtechs helps organizations move from AI experimentation to practical implementation by connecting business objectives with the right models, data, workflows, and technology architecture. Our AI consulting services cover discovery, opportunity assessment, solution architecture, implementation planning, automation, and continuous optimization.",
    techLogos: [
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "OpenAI", logo: "/assets/openai.svg" },
      { name: "TensorFlow", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
      { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
      { name: "AWS Bedrock", logo: "/assets/aws.svg" },
      { name: "Azure AI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
      { name: "FastAPI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" }
    ],
    sections: [
      {
        title: "What We Do",
        content: "We begin by understanding how your business operates, where teams spend repetitive effort, what information is difficult to access, and where delays affect customers or revenue. We then map suitable AI opportunities to business priorities instead of recommending technology simply because it is trending. Typical opportunities include intelligent document processing, knowledge assistants, customer support automation, internal copilots, predictive workflows, lead qualification, content operations, and AI-enabled analytics."
      },
      {
        title: "AI Strategy & Readiness Assessment",
        content: "A useful AI strategy needs more than a list of tools. We assess data availability, existing applications, APIs, security requirements, operational constraints, team capabilities, and expected business outcomes. The result is a prioritized roadmap that separates quick wins from larger transformation initiatives. For organizations already running AI pilots, we can review what has worked, identify bottlenecks, and define a path toward production deployment."
      },
      {
        title: "Generative AI & Enterprise AI Architecture",
        content: "We design practical architectures for LLM applications, retrieval-augmented generation, AI assistants, workflow automation, and agentic systems. Depending on the use case, the architecture can combine cloud services, databases, vector search, APIs, identity controls, observability, and human approval steps. Security, privacy, permissions, auditability, and cost are considered as part of the design rather than after deployment."
      },
      {
        title: "Implementation Roadmap",
        content: "Our delivery approach typically moves through discovery, use-case prioritization, proof of concept, architecture validation, production engineering, deployment, and optimization. Each phase has defined outcomes so stakeholders can evaluate feasibility before committing to larger implementation budgets. We can also work with an existing engineering team and provide architecture or implementation support rather than replacing internal teams."
      },
      {
        title: "Why Businesses Need AI Consulting",
        content: "The current AI market is moving toward production systems and measurable outcomes. A consulting layer helps prevent disconnected pilots, uncontrolled model usage, weak data foundations, and automation that creates more operational risk than value. A strong plan should explain what to automate, what to keep human-controlled, what data is required, how success will be measured, and how the solution can scale."
      }
    ],
    useCases: [
      "AI knowledge assistants",
      "Customer-service copilots",
      "Sales qualification & proposal generation",
      "Document extraction & internal search",
      "Workflow automation & predictive analytics",
      "Domain-specific decision support"
    ],
    process: [
      "Discover", "Assess", "Prioritize", "Architect", "Prototype", "Build", "Secure", "Deploy", "Measure", "Optimize"
    ],
    technologies: ["OpenAI API", "LangChain", "LlamaIndex", "Pinecone", "Python", "AWS Bedrock", "Azure OpenAI"],
    faqs: [
      {
            "question": "How does AI consulting help my enterprise start with AI safely?",
            "answer": "Our AI consulting service evaluates your existing data, security standards, and business processes to identify high-ROI use cases. We create a practical roadmap that minimizes operational risk while delivering measurable automation outcomes."
      },
      {
            "question": "What is the typical timeline for an AI strategy & discovery engagement?",
            "answer": "A typical AI discovery and roadmap phase takes 2 to 4 weeks, depending on organization size, complexity of workflows, data availability, and stakeholder requirements."
      },
      {
            "question": "Do you build custom AI solutions or only recommend third-party tools?",
            "answer": "We provide both strategy and hands-on custom AI development—including proprietary models, RAG pipelines, fine-tuned LLMs, and custom APIs integrated with your enterprise stack."
      },
      {
            "question": "How do you handle data privacy and security during AI consulting?",
            "answer": "Security is built into our designs. We ensure data stays within your enterprise boundaries, enforcing strict access controls, data encryption, and compliance with privacy regulations."
      },
      {
            "question": "What ROI can we expect from AI automation initiatives?",
            "answer": "Clients typically report 40% to 70% reduction in manual document processing time, faster customer query response, and significant cost savings in repetitive operational workflows."
      }
],
    ctaText: "If your organization has an AI idea but needs a clear implementation path, Nexxtechs can turn the requirement into a practical roadmap, architecture, and delivery plan."
  },

  "rag-development": {
    id: "rag-development",
    slug: "rag-development",
    seoTitle: "RAG Development Services for Secure Enterprise AI Search | Nexxtechs",
    metaDescription: "Build reliable RAG applications that connect LLMs with your private documents, databases, knowledge bases, and business systems.",
    keywords: ["RAG development services", "retrieval augmented generation development", "enterprise RAG", "RAG chatbot development", "vector database development", "AI knowledge assistant"],
    category: "AI & Automation",
    title: "RAG Development",
    tagline: "Connect your enterprise knowledge bases securely to advanced AI models.",
    heroIntro: "Retrieval-Augmented Generation (RAG) enables AI applications to retrieve relevant information from trusted business data before generating an answer. Nexxtechs develops custom RAG systems for internal knowledge search, customer support, document intelligence, research, and domain-specific assistants.",
    techLogos: [
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "OpenAI", logo: "/assets/openai.svg" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "FastAPI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Redis", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
      { name: "AWS Cloud", logo: "/assets/aws.svg" },
      { name: "Jupyter", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" }
    ],
    sections: [
      {
        title: "RAG Architecture & Knowledge Pipelines",
        content: "We design pipelines that ingest approved content, clean and transform it, split it into useful chunks, generate embeddings, store vectors and metadata, retrieve relevant context, and pass grounded context to a language model. The pipeline can connect documents, databases, websites, APIs, cloud storage, or internal knowledge systems depending on the use case."
      },
      {
        title: "Vector Search & Embeddings",
        content: "A strong RAG application depends on retrieval quality. We help select an appropriate vector database and embedding strategy, define metadata filters, tune chunking, and design retrieval logic around the way users actually ask questions. Hybrid retrieval can combine semantic similarity with keyword or structured filters when a single retrieval method is not enough."
      },
      {
        title: "Grounded AI Responses",
        content: "The goal is not simply to make a chatbot. The system should retrieve useful evidence and generate responses that stay within the available knowledge. We can design source references, confidence signals, fallback responses, access controls, and human escalation paths so users can understand where information came from and when the system should not answer."
      },
      {
        title: "Enterprise RAG & Access Control",
        content: "For enterprise use cases, document permissions and data isolation are essential. A user should only retrieve content they are authorized to access. We can design tenant-aware retrieval, role-based access, metadata filtering, encrypted data flows, logging, and controlled ingestion pipelines."
      },
      {
        title: "RAG Evaluation & Optimization",
        content: "RAG quality should be tested systematically. We evaluate retrieval relevance, answer faithfulness, completeness, latency, failure cases, and cost. We can create representative test questions and compare retrieval configurations before production release. Monitoring can then identify changes in data quality or user queries that require tuning."
      }
    ],
    useCases: [
      "Internal company knowledge assistant",
      "Policy and SOP intelligent search",
      "Product documentation & tech support assistant",
      "Legal and technical document multi-doc search",
      "Sales enablement & research assistants"
    ],
    process: [
      "Data Audit", "Chunking Strategy", "Embedding Pipeline", "Vector DB Setup", "Hybrid Search Tuning", "Ragas Evaluation", "Production Security", "Deployment"
    ],
    technologies: ["Pinecone", "Qdrant", "ChromaDB", "pgvector", "LangChain", "LlamaIndex", "OpenAI Embeddings", "FastAPI"],
    faqs: [
      {
            "question": "What is Retrieval-Augmented Generation (RAG) and why is it better than standard LLMs?",
            "answer": "RAG connects LLMs directly to your enterprise knowledge base, vector databases, and documents so generated responses are grounded in real, private business data rather than generic web knowledge."
      },
      {
            "question": "Which vector databases do you support for enterprise RAG systems?",
            "answer": "We work with Pinecone, Qdrant, Milvus, pgvector (PostgreSQL), Weaviate, and Chroma DB depending on your latency and hosting requirements."
      },
      {
            "question": "Can RAG connect to our internal databases and document repositories?",
            "answer": "Yes, we build pipelines to ingest PDFs, Word documents, Notion, Confluence, SQL databases, and internal APIs into real-time embedding pipelines."
      },
      {
            "question": "How do you prevent hallucinations in RAG applications?",
            "answer": "By enforcing strict semantic retrieval thresholds, source-attribution citation enforcement, and fallback human escalation paths whenever retrieval confidence is low."
      },
      {
            "question": "Can we enforce role-based access control (RBAC) on document search?",
            "answer": "Yes, users only retrieve search results from documents and vector embeddings they are explicitly authorized to view in your enterprise permissions system."
      }
],
    ctaText: "Have a large knowledge base that is difficult to search? Nexxtechs can design a RAG architecture that connects your trusted data with a practical AI interface."
  },

  "ai-agents": {
    id: "ai-agents",
    slug: "ai-agents",
    seoTitle: "AI Agent Development Services for Business Automation | Nexxtechs",
    metaDescription: "Design and build AI agents that plan tasks, use business tools, execute workflows, and operate with human oversight.",
    keywords: ["AI agent development", "AI agents development company", "agentic AI development", "autonomous AI workflows", "AI automation services", "multi-agent systems"],
    category: "AI & Automation",
    title: "AI Agents",
    tagline: "Autonomous agentic workflows that plan, execute, and deliver results.",
    heroIntro: "AI agents extend generative AI from answering questions to completing defined tasks. Nexxtechs builds agentic workflows that can interpret goals, retrieve information, call approved tools, coordinate steps, and request human approval where decisions require oversight.",
    techLogos: [
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "OpenAI", logo: "/assets/openai.svg" },
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "FastAPI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "Redis", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
      { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" }
    ],
    sections: [
      {
        title: "From Chatbots to Action-Oriented Agents",
        content: "A conventional chatbot primarily produces a response. An AI agent can follow a workflow: understand a request, inspect relevant information, call an API, perform an action, verify the result, and continue to the next step. We design these workflows around clearly defined business objectives and permission boundaries."
      },
      {
        title: "Agent Workflow Design",
        content: "We map tasks into tools, decisions, validations, and escalation points. For example, a lead-management agent could qualify an inbound request, retrieve CRM information, classify the lead, prepare a response, and create a follow-up task. A support agent could inspect a knowledge base, check account information, create a ticket, and escalate exceptions."
      },
      {
        title: "Tool & API Integration",
        content: "Useful agents need controlled access to business systems. We can integrate approved APIs, CRMs, ticketing platforms, databases, internal services, communication tools, and cloud functions. Tool permissions should be explicit so an agent cannot perform actions outside its intended scope."
      },
      {
        title: "Multi-Agent Systems",
        content: "Some complex processes can be divided into specialized agents—for example, research, validation, summarization, and reporting. We design coordination logic so agents have clear responsibilities and shared context rather than creating unnecessary complexity."
      },
      {
        title: "Security, Governance & Human Oversight",
        content: "Agentic automation creates new security considerations because software can take actions rather than simply return text. We include authentication, authorization, tool-level permissions, audit logs, approval gates, rate limits, monitoring, and failure handling. High-impact or irreversible actions can require human approval."
      }
    ],
    useCases: [
      "Customer support multi-step workflows",
      "Automated lead qualification & CRM updates",
      "Sales research & proposal assembly",
      "Procurement assistance & IT operations",
      "Document processing & back-office automation"
    ],
    process: [
      "Task Mapping", "Tool Spec", "Permission Boundaries", "Agent Orchestration", "Human Guardrails", "Simulation Testing", "Production Release"
    ],
    technologies: ["LangGraph", "CrewAI", "AutoGPT", "Python", "Node.js", "Docker", "REST APIs"],
    faqs: [
      {
            "question": "What are autonomous AI agents and how do they differ from chatbots?",
            "answer": "AI agents are goal-driven software programs that execute multi-step business workflows, use external tools, query APIs, and solve complex operational tasks autonomously without constant human prompts."
      },
      {
            "question": "What frameworks do you use for AI agent development?",
            "answer": "We build with LangChain, LangGraph, AutoGen, CrewAI, and custom Python agent frameworks tailored for enterprise scale."
      },
      {
            "question": "Can AI agents execute actions in external software and CRMs?",
            "answer": "Yes, agents can interact with CRMs, ERPs, email servers, databases, payment gateways, and third-party SaaS APIs."
      },
      {
            "question": "How do human-in-the-loop approvals work in AI agent workflows?",
            "answer": "Critical decisions (e.g. financial transactions, customer outbound emails, contract approvals) require explicit human confirmation before the agent proceeds."
      },
      {
            "question": "How do you monitor agent performance and prevent unexpected actions?",
            "answer": "We implement continuous telemetry, guardrails, rate limits, and audit logs to track every agent decision and API call in real time."
      }
],
    ctaText: "If your team has a repetitive multi-step process that still requires manual coordination, Nexxtechs can evaluate whether an AI agent can safely automate it."
  },

  "web-development": {
    id: "web-development",
    slug: "web-development",
    seoTitle: "Custom Web Development Services for Fast, SEO-Ready Websites | Nexxtechs",
    metaDescription: "Build fast, responsive, scalable websites and web applications with modern frontend, backend, API, SEO, and performance practices.",
    keywords: ["web development company", "custom web development services", "React development", "Next.js development", "full stack web development", "SEO friendly website development"],
    category: "Development",
    title: "Web Development",
    tagline: "High-performance, pixel-perfect, scalable web applications built for growth.",
    heroIntro: "Your website is often the first product experience a customer sees. Nexxtechs develops modern websites and web applications that combine responsive design, clean engineering, strong performance, accessible interfaces, and search-friendly architecture. We build marketing websites, business platforms, dashboards, portals, and custom web applications around the actual business requirement.",
    techLogos: [
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" }
    ],
    sections: [
      {
        title: "Custom Website Development",
        content: "We build websites around your brand, content structure, conversion goals, and technical requirements instead of relying on generic templates. The development process can include responsive layouts, reusable components, CMS or custom content management, forms, integrations, analytics, and deployment."
      },
      {
        title: "React & Modern Frontend Development",
        content: "For interactive products, we can use modern JavaScript frameworks and component-driven development. Reusable UI components make the application easier to maintain while performance-focused rendering and asset optimization improve the experience across devices."
      },
      {
        title: "Full-Stack Development",
        content: "When the project requires more than a frontend, we develop APIs, authentication, database integrations, admin panels, business logic, file handling, notifications, and third-party integrations. The backend architecture is designed around security, maintainability, scalability, and observability."
      },
      {
        title: "SEO & Performance Architecture",
        content: "SEO is included in the architecture rather than added at the end. We structure headings, metadata, internal links, crawlable content, canonical URLs, image alt text, structured data where appropriate, and clean URL patterns. Performance work can include optimized assets, lazy loading, caching, code splitting, efficient API calls, and Core Web Vitals considerations."
      },
      {
        title: "Business Integrations & Security",
        content: "Web products frequently need CRM, payment gateways, email, WhatsApp, analytics, maps, authentication providers, cloud storage, marketing platforms, or internal APIs. We design integrations with validation, error handling, security controls, HTTPS, secure headers, and sensible logging."
      }
    ],
    useCases: [
      "Corporate & Enterprise Websites",
      "SaaS Frontends & Product Web Apps",
      "High-Converting Landing Pages",
      "Customer Portals & Admin Dashboards",
      "Custom Business Applications"
    ],
    process: [
      "Requirements", "UI/UX Wireframing", "Frontend Architecture", "API Integration", "SEO & Core Web Vitals Optimization", "Security & QA", "Launch"
    ],
    technologies: ["React", "Next.js", "Tailwind CSS", "Node.js", "TypeScript", "PostgreSQL", "MongoDB", "Express"],
    faqs: [
      {
            "question": "What technology stack do you use for custom web development?",
            "answer": "Modern stack including React, Next.js, Vue, Node.js, Python/FastAPI, PostgreSQL, TailwindCSS, and cloud hosting platforms like AWS and Vercel."
      },
      {
            "question": "Are all websites built by Nexxtechs SEO-friendly and mobile-responsive?",
            "answer": "Yes, all web applications are built with semantic HTML5, fast SSR/static prerendering, meta tags, schema markup, and full mobile responsiveness."
      },
      {
            "question": "Can you convert our legacy enterprise web application to modern React/Next.js?",
            "answer": "Yes, we re-architect legacy web systems into modular, cloud-native micro-frontends and scalable APIs without disrupting live operations."
      },
      {
            "question": "Do you provide backend API development and database integration?",
            "answer": "Yes, we design secure RESTful and GraphQL APIs, microservices, webhooks, and scalable relational/NoSQL databases."
      },
      {
            "question": "How do you handle website performance and Core Web Vitals optimization?",
            "answer": "We optimize Core Web Vitals, image loading, code splitting, caching strategies, and CDN delivery for sub-second page load speeds."
      }
],
    ctaText: "Need a website that looks premium and also works as a real business system? Nexxtechs can design and engineer the complete web experience."
  },

  "mobile-app-development": {
    id: "mobile-app-development",
    slug: "mobile-app-development",
    seoTitle: "Mobile App Development Services for iOS & Android | Nexxtechs",
    metaDescription: "Build scalable mobile applications with modern UX, secure APIs, performance optimization, offline support, and reliable deployment.",
    keywords: ["mobile app development company", "Android app development", "iOS app development", "React Native app development", "Flutter app development", "cross platform app development"],
    category: "Development",
    title: "Mobile Apps",
    tagline: "Native-quality mobile applications for iOS & Android built for performance.",
    heroIntro: "Nexxtechs develops mobile applications for businesses that need a reliable customer-facing or internal mobile experience. We focus on product usability, performance, secure backend integration, scalable architecture, and a release process that supports future iterations.",
    techLogos: [
      { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Flutter", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
      { name: "Swift", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg" },
      { name: "Kotlin", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" },
      { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
      { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "GraphQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" }
    ],
    sections: [
      {
        title: "Cross-Platform & Native-Quality Experiences",
        content: "Cross-platform development can reduce duplicated engineering while still delivering a polished mobile experience. We can build with technologies such as React Native or Flutter when they match the product requirements, while using platform-specific capabilities where necessary."
      },
      {
        title: "Product Discovery & App Architecture",
        content: "Before development, we define user journeys, core screens, data flows, API requirements, authentication, notifications, analytics, offline behavior, and administrative needs. This reduces expensive changes after development begins."
      },
      {
        title: "Backend & API Integration",
        content: "A mobile app is usually one part of a larger system. We can build or integrate APIs for user accounts, payments, content, orders, bookings, messaging, analytics, and other business functions. API contracts and error states are designed with unreliable mobile networks in mind."
      },
      {
        title: "Performance & Offline Capabilities",
        content: "Mobile users can switch networks, lose connectivity, or use devices with limited resources. We design loading states, caching, synchronization, retry handling, image optimization, and offline capabilities where the business case requires them."
      },
      {
        title: "Security, Testing & App Store Release",
        content: "We use secure authentication patterns, protected API communication, token handling, input validation, and encrypted storage. Testing includes functional flows, API behavior, device compatibility, performance, and app store deployment."
      }
    ],
    useCases: [
      "Customer-facing mobile products",
      "Employee & internal field operation apps",
      "E-commerce & booking marketplaces",
      "SaaS companion mobile applications",
      "Logistics & real-time tracking apps"
    ],
    process: [
      "User Journey Spec", "UI/UX Mobile Design", "Cross-Platform Dev", "API Integration", "Offline Sync Setup", "Device Testing", "Store Deployment"
    ],
    technologies: ["React Native", "Flutter", "iOS (Swift)", "Android (Kotlin)", "Firebase", "Node.js API", "GraphQL"],
    faqs: [
      {
            "question": "Do you build cross-platform mobile apps for both iOS and Android?",
            "answer": "Yes, we develop cross-platform mobile apps for iOS and Android using React Native and Flutter for maximum code reuse, fast performance, and native feel."
      },
      {
            "question": "How long does custom mobile app development take?",
            "answer": "A typical MVP mobile application takes 6 to 12 weeks from wireframing and UI/UX design to App Store and Google Play submission."
      },
      {
            "question": "Can you integrate real-time notifications and payment gateways?",
            "answer": "Yes, we integrate Push Notifications (FCM/OneSignal), Razorpay, Stripe, Apple Pay, Google Pay, and real-time WebSockets."
      },
      {
            "question": "Do you assist with App Store and Google Play Store publishing?",
            "answer": "Yes, we handle app store developer guidelines compliance, provisioning profiles, asset creation, and submission approval support."
      },
      {
            "question": "How do you ensure mobile app security and offline data synchronization?",
            "answer": "We build local encrypted storage, offline data caching, biometrics (Touch/Face ID), and secure JWT/OAuth token handling."
      }
],
    ctaText: "Have an app idea or an existing product that needs a mobile version? Nexxtechs can take it from product architecture to production-ready application."
  },

  "saas-development": {
    id: "saas-development",
    slug: "saas-development",
    seoTitle: "SaaS Development Services for Scalable Multi-Tenant Products | Nexxtechs",
    metaDescription: "Launch secure SaaS products with multi-tenant architecture, subscriptions, billing, APIs, dashboards, and scalable cloud infrastructure.",
    keywords: ["SaaS development company", "SaaS application development", "multi tenant SaaS development", "SaaS MVP development", "subscription software development", "SaaS platform development"],
    category: "Development",
    title: "SaaS Development",
    tagline: "Architect and engineer subscription-based SaaS platforms engineered for scale.",
    heroIntro: "SaaS products require more than a polished interface. They need tenant isolation, user management, billing, permissions, APIs, observability, scalable infrastructure, and a product architecture that can evolve as customers grow. Nexxtechs helps businesses build SaaS MVPs and production platforms from architecture through deployment.",
    techLogos: [
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "Redis", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "AWS", logo: "/assets/aws.svg" },
      { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" }
    ],
    sections: [
      {
        title: "SaaS Product Architecture",
        content: "We design the core product model around organizations, users, roles, permissions, subscriptions, usage, data ownership, and application modules. The architecture can be optimized for an MVP while leaving a clear path toward larger-scale requirements."
      },
      {
        title: "Multi-Tenant Architecture",
        content: "Tenant isolation is a fundamental SaaS concern. Depending on the product, we can design shared-database, schema-based, or isolated data approaches with tenant-aware authorization and access controls. The right model depends on security, compliance, scale, and operational requirements."
      },
      {
        title: "Subscription & Billing Workflows",
        content: "SaaS products commonly need plans, trials, upgrades, downgrades, invoices, payment status, usage limits, and webhook-driven billing events. We design billing flows so the product state remains consistent with payment-provider events."
      },
      {
        title: "Authentication & Role Management",
        content: "A SaaS platform often has administrators, managers, members, support users, and other roles. We implement authentication and authorization around real product permissions rather than relying on frontend visibility alone."
      },
      {
        title: "Admin Analytics, Security & Reliability",
        content: "Product owners need visibility into customers, subscriptions, usage, system events, and support issues. SaaS applications should protect tenant data, manage secrets safely, validate requests, monitor errors, and maintain reliable backups."
      }
    ],
    useCases: [
      "B2B Enterprise SaaS Products",
      "Multi-Tenant Software Portals",
      "Subscription-based Workflows",
      "Analytics & Dashboard SaaS Platforms",
      "Developer Tools & API SaaS Products"
    ],
    process: [
      "Tenant Schema Design", "Auth & RBAC", "Core Engine Dev", "Stripe Billing Setup", "Admin Dashboard", "Cloud Infrastructure", "Production Launch"
    ],
    technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "Stripe API", "Docker", "AWS", "Redis"],
    faqs: [
      {
            "question": "What key features do you include in multi-tenant SaaS platforms?",
            "answer": "Multi-tenant database architecture, user authentication, role-based access control (RBAC), tier-based subscription management, admin portal, usage analytics, and developer APIs."
      },
      {
            "question": "Which payment gateways do you integrate for SaaS subscriptions?",
            "answer": "Stripe, Razorpay, Lemon Squeezy, and PayPal with recurring billing, webhooks, invoice generation, and tax handling."
      },
      {
            "question": "How is user data isolated in multi-tenant SaaS architecture?",
            "answer": "We implement schema-level or row-level tenant security (RLS) ensuring strict data isolation across enterprise customers."
      },
      {
            "question": "Can you build admin dashboards and user analytics for our SaaS?",
            "answer": "Yes, real-time analytics dashboards tracking MRR, active users, usage limits, churn rate, and system telemetry."
      },
      {
            "question": "What cloud infrastructure do you recommend for scaling SaaS applications?",
            "answer": "AWS, GCP, or Vercel using auto-scaling serverless containers, managed PostgreSQL/MongoDB, and global CDN caching."
      }
],
    ctaText: "If you are turning an idea into a subscription product, Nexxtechs can help define the architecture, MVP scope, and engineering roadmap."
  },

  "cloud-services": {
    id: "cloud-services",
    slug: "cloud-services",
    seoTitle: "Cloud Consulting & Migration Services for AWS, Azure and GCP | Nexxtechs",
    metaDescription: "Design, migrate, secure, and optimize cloud infrastructure across AWS, Azure, and Google Cloud for scalable applications.",
    keywords: ["cloud services company", "cloud consulting services", "AWS consulting", "Azure cloud services", "Google Cloud consulting", "cloud migration services", "cloud cost optimization"],
    category: "Cloud & IT",
    title: "Cloud Services",
    tagline: "Resilient cloud architecture, migration, and cost optimization across AWS, Azure, & GCP.",
    heroIntro: "Cloud infrastructure should support the business rather than become a source of complexity. Nexxtechs provides cloud architecture, migration, deployment, security, monitoring, and cost-optimization services across major cloud platforms.",
    techLogos: [
      { name: "AWS", logo: "/assets/aws.svg" },
      { name: "Azure", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
      { name: "Google Cloud", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" },
      { name: "Terraform", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Kubernetes", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
      { name: "Linux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
      { name: "NGINX", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg" }
    ],
    sections: [
      {
        title: "Cloud Architecture",
        content: "We design infrastructure around workload requirements, availability, security, performance, cost, and operational ownership. Architectures can include compute, managed databases, object storage, networking, IAM, load balancing, monitoring, backups, and automated deployment."
      },
      {
        title: "Cloud Migration Strategy",
        content: "Migration starts with workload discovery and dependency mapping. We identify what should move, what should be modernized, and what should remain unchanged. Migration plans can cover on-premise to cloud, cloud-to-cloud, or infrastructure modernization."
      },
      {
        title: "AWS, Azure & Google Cloud Optimization",
        content: "The correct provider and service mix depends on the workload. We can work with common services across AWS, Microsoft Azure, and Google Cloud and design architectures around portability, managed services, performance, and operational simplicity."
      },
      {
        title: "Cloud Security & Identity Management",
        content: "Cloud security includes identity and access management, least-privilege permissions, network controls, encryption, secrets management, logging, monitoring, backup policies, and security baselines."
      },
      {
        title: "Cost Optimization & Observability",
        content: "Cloud costs can increase through idle resources, overprovisioning, inefficient storage, unnecessary data transfer, and poor scaling policies. We analyze resource usage and architecture to identify practical optimization opportunities while protecting reliability."
      }
    ],
    useCases: [
      "On-Premise to Cloud Migration",
      "AWS / Azure / GCP Infrastructure Setup",
      "Cloud Cost Audit & Billing Reduction",
      "Disaster Recovery & High Availability",
      "Cloud-Native Application Modernization"
    ],
    process: [
      "Discovery & Audit", "Target Architecture", "Migration Planning", "IaC Setup", "Data Migration", "Cutover & Testing", "Cost Optimization"
    ],
    technologies: ["AWS", "Microsoft Azure", "Google Cloud", "Terraform", "CloudWatch", "Kubernetes", "Docker"],
    ctaText: "Planning a cloud migration or struggling with cloud cost and reliability? Nexxtechs can assess the current environment and build a practical cloud roadmap."
  },

  "devops-ci-cd": {
    id: "devops-ci-cd",
    slug: "devops-ci-cd",
    seoTitle: "DevOps & CI/CD Services for Faster, Safer Software Delivery | Nexxtechs",
    metaDescription: "Automate build, test, security, and deployment workflows with CI/CD, Docker, Kubernetes, infrastructure as code, and cloud DevOps.",
    keywords: ["DevOps services", "CI/CD consulting", "DevOps automation", "Docker Kubernetes services", "cloud DevOps", "deployment automation", "infrastructure as code"],
    category: "Cloud & IT",
    title: "DevOps & CI/CD",
    tagline: "Automate delivery pipelines, containerize applications, and secure deployments.",
    heroIntro: "DevOps connects development and operations through automation, repeatable environments, observability, and reliable release practices. Nexxtechs helps teams build CI/CD pipelines and cloud delivery workflows that reduce manual deployment effort and improve release consistency.",
    techLogos: [
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Kubernetes", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
      { name: "Jenkins", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg" },
      { name: "GitHub Actions", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "Terraform", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg" },
      { name: "Ansible", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ansible/ansible-original.svg" },
      { name: "AWS", logo: "/assets/aws.svg" },
      { name: "Linux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" }
    ],
    sections: [
      {
        title: "CI/CD Pipeline Engineering",
        content: "We design pipelines for source control, dependency installation, testing, security checks, artifact creation, environment deployment, and release validation. Pipelines can support separate development, staging, and production environments with appropriate approval controls."
      },
      {
        title: "Docker & Containerization",
        content: "Containers package applications with their runtime dependencies and make environments more consistent. We can containerize frontend and backend services, optimize images, define compose-based development environments, and prepare workloads for container orchestration."
      },
      {
        title: "Kubernetes & Container Orchestration",
        content: "For workloads that need orchestration, we can design Kubernetes deployments around services, ingress, configuration, secrets, health checks, scaling, and resource management. Kubernetes is used where its operational benefits justify its complexity."
      },
      {
        title: "Infrastructure as Code (IaC)",
        content: "Infrastructure as code makes environments repeatable and reviewable. We can structure infrastructure definitions so cloud resources, networking, permissions, and application environments can be recreated consistently."
      },
      {
        title: "Observability, Reliability & DevSecOps",
        content: "Logs, metrics, alerts, health checks, deployment tracking, and application monitoring help teams detect issues quickly. Security is incorporated into CI/CD through dependency scanning, image scanning, secret detection, and static analysis."
      }
    ],
    useCases: [
      "Automated CI/CD Pipeline Build",
      "Dockerization of Legacy & Modern Apps",
      "Kubernetes Cluster Deployment & Config",
      "Terraform / IaC Environment Setup",
      "DevSecOps & Automated Security Scanning"
    ],
    process: [
      "Pipeline Audit", "Containerization", "IaC Scripting", "CI/CD Pipeline Build", "Staging Validation", "Zero-Downtime Release Setup"
    ],
    technologies: ["Docker", "Kubernetes", "GitHub Actions", "GitLab CI", "Jenkins", "Terraform", "Prometheus", "Grafana"],
    ctaText: "If deployments are still manual, fragile, or difficult to troubleshoot, Nexxtechs can design a DevOps workflow that makes delivery more repeatable and measurable."
  },

  "vulnerability-assessment": {
    id: "vulnerability-assessment",
    slug: "vulnerability-assessment",
    seoTitle: "Vulnerability Assessment & Security Testing Services | Nexxtechs",
    metaDescription: "Identify and prioritize security weaknesses across web applications, APIs, networks, and cloud environments with structured vulnerability assessment.",
    keywords: ["vulnerability assessment services", "cybersecurity assessment", "web application security testing", "API security testing", "network vulnerability assessment", "cloud security assessment"],
    category: "Cloud & IT",
    title: "Vulnerability Assessment",
    tagline: "Proactively discover, analyze, and eliminate security flaws across your digital infrastructure.",
    heroIntro: "A vulnerability assessment helps organizations understand where security weaknesses exist before they become incidents. Nexxtechs provides structured security assessments for web applications, APIs, networks, and selected cloud environments, with findings prioritized by technical severity, exposure, and business context.",
    techLogos: [
      { name: "Linux Security", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "Bash Scripts", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Postman", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
      { name: "AWS Cloud", logo: "/assets/aws.svg" },
      { name: "NGINX", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" }
    ],
    sections: [
      {
        title: "Assessment Scope & Rules of Engagement",
        content: "We define what is authorized for testing, which assets are included, the testing window, accounts or roles required, and what actions are restricted. Clear scope protects both the organization and the assessment process."
      },
      {
        title: "Web & API Security Assessment",
        content: "Applications and APIs can expose authentication, authorization, input validation, configuration, session, and business-logic weaknesses. Testing examines relevant attack surfaces and validates findings in a controlled manner."
      },
      {
        title: "Network & Infrastructure Assessment",
        content: "Network assessments can review exposed services, insecure configurations, outdated components, segmentation concerns, and unnecessary exposure. The goal is to provide a prioritized remediation view rather than an overwhelming list of scanner output."
      },
      {
        title: "Cloud Security Review",
        content: "Cloud environments require attention to identity permissions, exposed services, storage access, network configuration, logging, secrets, and security controls. Reviews can be aligned to the specific cloud architecture and project scope."
      },
      {
        title: "Automated Scanning + Manual Validation & Reporting",
        content: "Automated tools are useful for breadth, but scanner results can contain false positives. We combine automated discovery with manual validation where appropriate. A professional report explains the affected asset, evidence, risk context, technical impact, and remediation direction."
      }
    ],
    useCases: [
      "Web Application Security Assessments",
      "REST & GraphQL API Vulnerability Audits",
      "Network Infrastructure Vulnerability Scanning",
      "Cloud Configuration & Identity Audits",
      "Pre-Launch Security Compliance Verification"
    ],
    process: [
      "Scoping", "Reconnaissance", "Automated Scan", "Manual Verification", "Risk Analysis", "Executive Report", "Remediation Workshop", "Retest"
    ],
    technologies: ["Burp Suite", "OWASP ZAP", "Nmap", "Nessus", "Metasploit", "Postman Security Tests"],
    faqs: [
      {
            "question": "What is the difference between vulnerability assessment and penetration testing?",
            "answer": "Vulnerability assessment scans systems for security flaws; pentesting actively simulates authorized cyber-attacks to exploit vulnerabilities and verify business impact."
      },
      {
            "question": "What digital assets can you assess for security vulnerabilities?",
            "answer": "Web applications, APIs, mobile apps, network firewalls, cloud infrastructure (AWS/Azure), and database configurations."
      },
      {
            "question": "Will security testing cause any downtime or disruption to our live systems?",
            "answer": "No, we conduct non-intrusive automated and manual testing with controlled rate limits, with optional off-peak scheduling."
      },
      {
            "question": "How frequently should an enterprise conduct vulnerability security assessments?",
            "answer": "Quarter-yearly for active systems, or after every major software release, infrastructure change, or compliance mandate."
      },
      {
            "question": "What deliverables will we receive after a vulnerability assessment?",
            "answer": "Executive summary, detailed technical findings prioritized by OWASP/CVSS severity, proof-of-concept steps, and remediation guidance."
      }
],
    ctaText: "Want to understand where your application or infrastructure is exposed? Nexxtechs can define a scoped assessment and provide a practical remediation roadmap."
  },

  "social-media-marketing": {
    id: "social-media-marketing",
    slug: "social-media-marketing",
    seoTitle: "Social Media Marketing Services for Brand Growth & Engagement | Nexxtechs",
    metaDescription: "Build a consistent social media presence with strategy, content systems, creative assets, community engagement, and performance reporting.",
    keywords: ["social media marketing agency", "social media management services", "Instagram marketing", "LinkedIn marketing", "social media strategy", "content marketing services"],
    category: "Marketing & Design",
    title: "Social Media Marketing",
    tagline: "Build brand authority, active community engagement, and organic digital reach.",
    heroIntro: "Social media works best when content, brand positioning, creative execution, and measurement operate as one system. Nexxtechs helps businesses build a consistent social presence around their target audience, product value, brand voice, and business goals.",
    techLogos: [
      { name: "Meta / IG", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" },
      { name: "LinkedIn", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" },
      { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
      { name: "Photoshop", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg" },
      { name: "Illustrator", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-line.svg" },
      { name: "Premiere Pro", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-original.svg" },
      { name: "Canva", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
      { name: "Twitter / X", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/twitter/twitter-original.svg" }
    ],
    sections: [
      {
        title: "Social Media Strategy",
        content: "We define the role of each platform, audience segments, content pillars, posting cadence, creative direction, and measurable objectives. A B2B technology company may prioritize expertise and lead generation, while a consumer brand may emphasize visual storytelling and community engagement."
      },
      {
        title: "Content Planning & Production",
        content: "We can develop content calendars, post concepts, short-form content ideas, carousels, educational posts, product communication, campaign themes, and visual direction. Content is planned around business relevance rather than posting simply to fill a calendar."
      },
      {
        title: "Platform-Specific Execution",
        content: "Different platforms have different audience expectations and content formats. We adapt messaging for channels such as Instagram, LinkedIn, Facebook, YouTube, or other relevant networks rather than copying identical posts everywhere."
      },
      {
        title: "Community & Engagement",
        content: "Social media is not only publishing. Timely responses, comment management, audience questions, feedback collection, and community interactions help a brand understand what customers actually care about."
      },
      {
        title: "Analytics, Brand Consistency & AI Workflow",
        content: "Visual systems, typography, messaging style, and templates help maintain a recognizable identity. Performance is reviewed using meaningful metrics such as reach, engagement quality, profile actions, clicks, and leads."
      }
    ],
    useCases: [
      "B2B LinkedIn Thought Leadership",
      "B2C Instagram & Visual Brand Growth",
      "Multi-Channel Short Video Operations",
      "Active Brand Community Management",
      "Social Commerce & Organic Funnels"
    ],
    process: [
      "Brand Audit", "Audience Profiling", "Content Pillars", "Creative System", "Publishing Cadence", "Community Mgmt", "Monthly Analytics"
    ],
    technologies: ["Figma", "Adobe Creative Cloud", "Canva", "CapCut", "Buffer / Hootsuite", "Meta Business Suite", "LinkedIn Campaign Manager"],
    faqs: [
      {
            "question": "Which social media channels do you manage for business growth?",
            "answer": "LinkedIn, Instagram, Facebook, Twitter (X), YouTube, and specialized B2B channels tailored to your target industry."
      },
      {
            "question": "Do you create custom visual content, graphics, and video reels?",
            "answer": "Yes, our design team produces brand-aligned graphics, carousel sliders, short-form video reels, and promotional copy."
      },
      {
            "question": "How do you track lead conversions and marketing ROI?",
            "answer": "UTM tracking, Google Analytics 4, pixel tracking, lead form attribution, and monthly performance reports."
      },
      {
            "question": "Is social media marketing effective for B2B tech companies?",
            "answer": "Yes, targeted LinkedIn content, founder thought leadership, and case study promotion are powerful drivers of B2B enterprise leads."
      },
      {
            "question": "What is the recommended minimum duration for effective marketing?",
            "answer": "A 3-month consistent campaign is recommended to build brand authority, engage target audiences, and generate qualified leads."
      }
],
    ctaText: "Need a social presence that supports actual business goals instead of only increasing posting volume? Nexxtechs can build a strategy and content system around your brand."
  },

  "performance-marketing": {
    id: "performance-marketing",
    slug: "performance-marketing",
    seoTitle: "Performance Marketing Services for Leads, Sales & Measurable Growth | Nexxtechs",
    metaDescription: "Plan, launch, track, and optimize paid campaigns across search and social platforms with conversion-focused landing pages and analytics.",
    keywords: ["performance marketing agency", "paid advertising services", "Google Ads management", "Meta Ads management", "lead generation marketing", "conversion rate optimization"],
    category: "Marketing & Design",
    title: "Performance Marketing",
    tagline: "Drive high-converting leads, sales, and maximized return on ad spend (ROAS).",
    heroIntro: "Performance marketing focuses on measurable business outcomes. Nexxtechs combines paid media strategy, audience targeting, creative testing, landing-page optimization, conversion tracking, and reporting to help businesses understand what their advertising spend is producing.",
    techLogos: [
      { name: "Google Ads", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
      { name: "Meta Ads", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" },
      { name: "LinkedIn Ads", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" },
      { name: "GA4 Analytics", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
      { name: "React Landers", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
      { name: "Postman", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
      { name: "WordPress", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg" }
    ],
    sections: [
      {
        title: "Campaign Strategy",
        content: "We map campaigns to the customer journey: awareness, consideration, lead capture, conversion, and remarketing. Campaign structure is based on the offer, audience, geography, sales process, and conversion objective."
      },
      {
        title: "Google & Search Advertising",
        content: "Search campaigns can capture demand when users are actively looking for a product or service. Keyword intent, ad messaging, landing-page relevance, conversion tracking, and negative keyword management all influence campaign quality."
      },
      {
        title: "Meta & Social Advertising",
        content: "Social advertising can create demand and reach defined audiences through creative, interests, behaviors, remarketing, and platform signals. We test creative concepts and audience structures rather than relying on one ad variation."
      },
      {
        title: "Landing Pages & CRO (Conversion Rate Optimization)",
        content: "Traffic quality cannot compensate for a weak landing experience. We can align ad messaging with landing-page headlines, benefits, proof, forms, calls to action, mobile experience, and page performance."
      },
      {
        title: "Tracking, Attribution & Optimization",
        content: "Reliable decisions require reliable data. We set up relevant conversion events, analytics, UTM conventions, lead-source tracking, and reporting so teams can connect campaigns with downstream outcomes."
      }
    ],
    useCases: [
      "B2B High-Intent Google Search Ads",
      "Meta Ads (Instagram & Facebook) Lead Generation",
      "Retargeting & Multi-Touch Ad Funnels",
      "Landing Page Conversion Rate Optimization (CRO)",
      "ROAS-Driven E-Commerce & SaaS Ad Scaling"
    ],
    process: [
      "Funnel Audit", "Keyword & Audience Mining", "Ad Creative Testing", "Landing Page Setup", "Pixel & Event Tracking", "Campaign Launch", "Weekly ROAS Tuning"
    ],
    technologies: ["Google Ads", "Meta Ads Manager", "Google Analytics 4", "Google Tag Manager", "Hotjar", "Unbounce / Custom React Landers"],
    faqs: [
      {
            "question": "What ad platforms do you manage for performance marketing?",
            "answer": "Google Ads (Search, Display, Shopping), Meta Ads (Facebook & Instagram), LinkedIn Ads, and remarketing networks."
      },
      {
            "question": "How do you optimize Cost Per Lead (CPL) and Return on Ad Spend (ROAS)?",
            "answer": "Continuous A/B testing of ad copy, landing pages, audience segmentation, negative keywords, and conversion bid strategies."
      },
      {
            "question": "Do you design custom landing pages for ad campaigns?",
            "answer": "Yes, conversion-focused landing pages designed specifically for high ad relevance scores and maximum conversion rates."
      },
      {
            "question": "What is the minimum budget required for performance ads?",
            "answer": "Budget depends on target region and industry competitiveness, but we recommend starting with a structured testing budget."
      },
      {
            "question": "How do you prevent wasted ad spend on unqualified clicks?",
            "answer": "Click fraud detection software, IP exclusions, audience filter refinements, and active daily bid monitoring."
      }
],
    ctaText: "If you are spending on ads but cannot clearly connect campaigns to leads or sales, Nexxtechs can help build a measurable performance marketing system."
  },

  "ui-ux-design": {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    seoTitle: "UI/UX Design Services for Web, Mobile & SaaS Products | Nexxtechs",
    metaDescription: "Design intuitive digital products with user research, information architecture, wireframes, high-fidelity UI, prototypes, and design systems.",
    keywords: ["UI UX design services", "product design agency", "SaaS UI UX design", "website UX design", "mobile app UI design", "UX research and wireframing"],
    category: "Marketing & Design",
    title: "UI/UX Design",
    tagline: "Create clear, high-converting digital product experiences users love.",
    heroIntro: "Good UI/UX design reduces friction between what a user wants to accomplish and what the product asks them to do. Nexxtechs designs websites, SaaS products, dashboards, and mobile experiences with a focus on clarity, usability, visual consistency, accessibility, and conversion.",
    techLogos: [
      { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
      { name: "Adobe XD", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg" },
      { name: "Illustrator", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-line.svg" },
      { name: "Photoshop", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg" },
      { name: "Sketch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sketch/sketch-original.svg" },
      { name: "Storybook", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/storybook/storybook-original.svg" },
      { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "HTML5 / CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" }
    ],
    sections: [
      {
        title: "User & Business Understanding",
        content: "Design starts with understanding the product, target users, business goals, user journeys, constraints, and success metrics. Where research data is available, we use it to identify friction rather than designing purely from assumptions."
      },
      {
        title: "Information Architecture & User Flow",
        content: "We organize pages, navigation, content, and actions so users can find information and complete tasks efficiently. Clear information architecture becomes especially important for dashboards, SaaS products, and content-heavy websites."
      },
      {
        title: "Wireframing & Interactive Prototyping",
        content: "Low-fidelity wireframes help validate structure before visual polish. Interactive prototypes can then demonstrate flows such as onboarding, checkout, booking, dashboards, or account management."
      },
      {
        title: "High-Fidelity UI Design & Systems",
        content: "Visual design covers layout, typography, spacing, components, responsive behavior, states, forms, navigation, and interaction patterns. Reusable components and design tokens reduce inconsistency as a product grows."
      },
      {
        title: "Micro-Interactions, Developer Handoff & CRO",
        content: "Motion can communicate state changes, guide attention, and make interfaces feel responsive. Design specifications, components, responsive states, assets, and interaction notes help engineering teams implement the interface accurately."
      }
    ],
    useCases: [
      "SaaS Platform & Enterprise Dashboard UI/UX",
      "Mobile App Interface Design (iOS / Android)",
      "High-Converting Web & Landing Page UX",
      "Design System Creation & UI Kit Tokens",
      "UX Audit & Conversion Friction Redesign"
    ],
    process: [
      "Research & Discovery", "User Journey Mapping", "Wireframing", "Design System Setup", "High-Fi UI Mockups", "Interactive Prototype", "Dev Handoff"
    ],
    technologies: ["Figma", "Adobe XD", "Principle", "Framer", "Storybook", "Tailwind Design Tokens"],
    faqs: [
      {
            "question": "What is your UI/UX design process for new digital products?",
            "answer": "User research, wireframing, interactive prototyping in Figma, visual UI styling, design system creation, and usability testing."
      },
      {
            "question": "Do you deliver clickable Figma prototypes for developer handoff?",
            "answer": "Yes, complete pixel-perfect Figma prototypes with component libraries, design tokens, responsive breakpoints, and developer handoff specs."
      },
      {
            "question": "Can you redesign our existing web or mobile app to improve conversions?",
            "answer": "Yes, we audit existing user drop-offs, simplify navigation, modernize visual aesthetics, and improve conversion paths."
      },
      {
            "question": "Do you create complete design systems for enterprise teams?",
            "answer": "Yes, reusable UI component kits, color tokens, typography scales, icon sets, and accessibility standards."
      },
      {
            "question": "How do you validate design usability with target users?",
            "answer": "Interactive user testing, heatmaps, prototype walkthroughs with stakeholders, and usability feedback sessions."
      }
],
    ctaText: "Have a website or product that looks good but still feels difficult to use? Nexxtechs can audit the experience and redesign the key user journeys."
  }
};

// Helper aliases map to support both slug formats
export const serviceAliases: Record<string, string> = {
  "mobile-apps": "mobile-app-development",
  "cyber-security": "vulnerability-assessment"
};
