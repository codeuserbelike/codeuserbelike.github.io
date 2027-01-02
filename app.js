/* ==========================================================================
   Orlando Mo Chen — Portfolio Application Logic
   Pure ES6+ (Zero dependencies): i18n (ES/EN), Theme Toggle, Project Filters
   ========================================================================== */

(() => {
  'use strict';

  const GITHUB_BASE = 'https://github.com/codeuserbelike/';
  const EMAIL_ADDRESS = 'omochen@unicartagena.edu.co';

  const I18N = {
    es: {
      page_title: 'Orlando Mo Chen · Analítica de Datos, Backend & Cloud',
      skip_link: 'Saltar al contenido principal',
      nav_about: 'Sobre mí',
      nav_projects: 'Proyectos',
      nav_skills: 'Habilidades',
      nav_certs: 'Certificaciones',
      nav_contact: 'Contacto',
      hero_status: 'Disponible para prácticas & proyectos',
      hero_kicker: '> Hola, soy',
      hero_subtitle: 'Estudiante de Ingeniería de Sistemas · Analítica de Datos · Backend · Cloud (AWS)',
      hero_location: 'Cartagena, Colombia — Universidad de Cartagena',
      lang_native: 'Nativo',
      hero_bio:
        'Construyo soluciones end-to-end que unen ciencia de datos, analítica financiera, arquitecturas backend robustas y despliegue en la nube. Enfocado en transformar datos transaccionales en métricas claras, modelos reproducibles y APIs listas para producción.',
      cta_live_demo: 'Ver Demo en Vivo (React)',
      cta_download_cv: 'Descargar CV (PDF)',
      stat_projects: 'Proyectos técnicos',
      stat_aws: 'Certificaciones Academy',
      stat_langs: 'Idiomas (ES · ZH · EN)',
      stat_focus: 'Datos · Backend · Cloud',
      projects_eyebrow: '01 / PORTAFOLIO',
      projects_title: 'Proyectos Destacados',
      projects_desc:
        'Selección de proyectos en analítica financiera, machine learning, inteligencia de negocios y desarrollo backend con métricas verificables.',
      filter_all: 'Todos',
      filter_analytics: 'Analítica & ML',
      filter_security: 'Ciberseguridad',
      filter_backend: 'Backend & Cloud',
      filter_frontend: 'Frontend & Demos',
      search_placeholder: 'Buscar por tecnología o tema (ej. AWS, React, SQL, OWASP, Docker, ML)...',
      search_empty: 'No se encontraron proyectos que coincidan con tu búsqueda.',
      live_badge: 'Demo en Vivo',
      btn_demo: 'Demo en Vivo',
      btn_repo: 'Ver Código',
      skills_eyebrow: '02 / STACK TECNOLÓGICO',
      skills_title: 'Habilidades & Herramientas',
      skills_desc:
        'Tecnologías que utilizo para modelar datos, diseñar APIs seguras y desplegar aplicaciones escalables.',
      skill_cat_languages: 'Lenguajes',
      skill_cat_analytics: 'Analítica, BI & ML',
      skill_cat_web: 'Backend & Frontend',
      skill_cat_cloud: 'Cloud & DevOps',
      certs_eyebrow: '03 / FORMACIÓN',
      certs_title: 'Certificaciones & Educación',
      certs_desc:
        'Formación universitaria en ingeniería de software y certificaciones oficiales en arquitectura y desarrollo en la nube.',
      edu_badge: 'Educación',
      edu_period: '2021 – Actualidad',
      edu_degree: 'Ingeniería de Sistemas',
      edu_desc:
        'Formación integral en algoritmos, estructuras de datos, bases de datos relacionales y NoSQL, ingeniería de software, analítica de datos y arquitectura de sistemas distribuidos.',
      cert_dev_desc:
        'Desarrollo, despliegue y depuración de aplicaciones nativas en la nube utilizando SDKs de AWS, APIs serverless (Lambda, API Gateway), almacenamiento gestionado y seguridad con IAM.',
      cert_found_desc:
        'Fundamentos de arquitectura en la nube, servicios core de cómputo, redes, almacenamiento, bases de datos, seguridad, precios y buenas prácticas del AWS Well-Architected Framework.',
      contact_eyebrow: '04 / CONTACTO',
      contact_title: '¿Conversamos?',
      contact_desc:
        'Estoy abierto a oportunidades en analítica de datos, ciencia de datos, desarrollo backend y cloud. Escríbeme directamente o conecta conmigo en LinkedIn y GitHub.',
      copy_email: 'Copiar correo electrónico',
      copied_email: '¡Correo copiado!',
      footer_built: 'Hecho con HTML, CSS y JS puro · Desplegado en GitHub Pages',
      back_to_top: 'Volver arriba ↑',
      aria_lang_toggle: 'Cambiar idioma a inglés',
      aria_theme_to_light: 'Cambiar a modo claro',
      aria_theme_to_dark: 'Cambiar a modo oscuro',
      cat_labels: {
        analytics: 'Analítica & ML',
        security: 'Ciberseguridad',
        backend: 'Backend & Cloud',
        frontend: 'Frontend & Demos',
      },
    },
    en: {
      page_title: 'Orlando Mo Chen · Data Analytics, Backend & Cloud',
      skip_link: 'Skip to main content',
      nav_about: 'About',
      nav_projects: 'Projects',
      nav_skills: 'Skills',
      nav_certs: 'Certifications',
      nav_contact: 'Contact',
      hero_status: 'Open to internships & projects',
      hero_kicker: '> Hi, I am',
      hero_subtitle: 'Systems Engineering Student · Data Analytics · Backend · Cloud (AWS)',
      hero_location: 'Cartagena, Colombia — Universidad de Cartagena',
      lang_native: 'Native',
      hero_bio:
        'I build end-to-end solutions bridging data science, financial analytics, resilient backend architectures, and cloud deployment. Focused on turning transactional data into clear KPIs, reproducible ML models, and production-ready APIs.',
      cta_live_demo: 'View Live Demo (React)',
      cta_download_cv: 'Download Resume (PDF)',
      stat_projects: 'Technical projects',
      stat_aws: 'AWS Academy Badges',
      stat_langs: 'Languages (ES · ZH · EN)',
      stat_focus: 'Data · Backend · Cloud',
      projects_eyebrow: '01 / PORTFOLIO',
      projects_title: 'Featured Projects',
      projects_desc:
        'Selected work across financial analytics, machine learning, business intelligence, and backend engineering with measurable outcomes.',
      filter_all: 'All',
      filter_analytics: 'Analytics & ML',
      filter_security: 'Cybersecurity',
      filter_backend: 'Backend & Cloud',
      filter_frontend: 'Frontend & Demos',
      search_placeholder: 'Search by tech or topic (e.g., AWS, React, SQL, OWASP, Docker, ML)...',
      search_empty: 'No projects match your current search query.',
      live_badge: 'Live Demo',
      btn_demo: 'Live Demo',
      btn_repo: 'Source Code',
      skills_eyebrow: '02 / TECH STACK',
      skills_title: 'Skills & Tools',
      skills_desc:
        'Technologies I use to model data, architect secure APIs, and ship scalable cloud applications.',
      skill_cat_languages: 'Languages',
      skill_cat_analytics: 'Analytics, BI & ML',
      skill_cat_web: 'Backend & Frontend',
      skill_cat_cloud: 'Cloud & DevOps',
      certs_eyebrow: '03 / CREDENTIALS',
      certs_title: 'Certifications & Education',
      certs_desc:
        'University training in software engineering alongside official cloud architecture and development certifications.',
      edu_badge: 'Education',
      edu_period: '2021 – Present',
      edu_degree: 'B.S. in Systems Engineering',
      edu_desc:
        'Comprehensive foundation in algorithms, data structures, relational and NoSQL databases, software engineering, data analytics, and distributed systems.',
      cert_dev_desc:
        'Developing, deploying, and debugging cloud-native applications using AWS SDKs, serverless APIs (Lambda, API Gateway), managed storage, and IAM security.',
      cert_found_desc:
        'Cloud architecture fundamentals covering core compute, networking, storage, databases, security, pricing, and AWS Well-Architected best practices.',
      contact_eyebrow: '04 / CONTACT',
      contact_title: "Let's Connect",
      contact_desc:
        'Open to opportunities in data analytics, data science, backend engineering, and cloud. Reach out directly via email or connect on LinkedIn and GitHub.',
      copy_email: 'Copy email address',
      copied_email: 'Email copied!',
      footer_built: 'Built with vanilla HTML, CSS & JS · Hosted on GitHub Pages',
      back_to_top: 'Back to top ↑',
      aria_lang_toggle: 'Switch language to Spanish',
      aria_theme_to_light: 'Switch to light mode',
      aria_theme_to_dark: 'Switch to dark mode',
      cat_labels: {
        analytics: 'Analytics & ML',
        security: 'Cybersecurity',
        backend: 'Backend & Cloud',
        frontend: 'Frontend & Demos',
      },
    },
  };

  const PROJECTS = [
    {
      repo: 'dashboard-financiero-react',
      category: 'frontend',
      featured: true,
      liveUrl: 'https://codeuserbelike.github.io/dashboard-financiero-react/',
      metric: {
        es: 'Demo Interactiva · KPIs Financieros',
        en: 'Interactive Demo · Financial KPIs',
      },
      title: {
        es: 'Dashboard Financiero Interactivo',
        en: 'Interactive Financial Dashboard',
      },
      description: {
        es: 'Aplicación web en React para visualizar KPIs bancarios, flujo de caja, cartera y tendencias con filtros dinámicos y diseño responsivo.',
        en: 'React web application visualizing banking KPIs, cash flow, portfolio metrics, and trends with dynamic filters and responsive design.',
      },
      tags: ['React', 'JavaScript', 'Charts', 'BI', 'GitHub Pages'],
    },
    {
      repo: 'deteccion-fraude-transacciones',
      category: 'analytics',
      metric: {
        es: 'F1 0.87 · -36% Falsos Positivos',
        en: 'F1 0.87 · -36% False Positives',
      },
      title: {
        es: 'Detección de Fraude en Transacciones',
        en: 'Transaction Fraud Detection',
      },
      description: {
        es: 'Pipeline de Machine Learning para detectar transacciones fraudulentas desbalanceadas optimizando umbral de decisión y reduciendo falsas alarmas.',
        en: 'Machine Learning pipeline detecting imbalanced fraudulent transactions by tuning decision thresholds and cutting false positives.',
      },
      tags: ['Python', 'scikit-learn', 'pandas', 'Imbalanced ML'],
    },
    {
      repo: 'analisis-riesgo-credito',
      category: 'analytics',
      metric: {
        es: 'PAR30/PAR90 · Vintage · Streamlit',
        en: 'PAR30/PAR90 · Vintage · Streamlit',
      },
      title: {
        es: 'Análisis de Riesgo de Crédito',
        en: 'Credit Risk Analytics',
      },
      description: {
        es: 'Evaluación de cartera de crédito con indicadores PAR30/PAR90, curvas de cosecha (Vintage) y tablero interactivo en Streamlit.',
        en: 'Credit portfolio risk assessment featuring PAR30/PAR90 delinquency ratios, Vintage cohort curves, and an interactive Streamlit dashboard.',
      },
      tags: ['Python', 'Streamlit', 'SQL', 'Riesgo de Crédito'],
    },
    {
      repo: 'segmentacion-clientes-rfm',
      category: 'analytics',
      metric: {
        es: 'K-Means Silhouette 0.64 · CLV',
        en: 'K-Means Silhouette 0.64 · CLV',
      },
      title: {
        es: 'Segmentación de Clientes RFM & CLV',
        en: 'Customer Segmentation (RFM & CLV)',
      },
      description: {
        es: 'Segmentación no supervisada combinando Recencia, Frecuencia, Monto (RFM) y Customer Lifetime Value para estrategias de retención.',
        en: 'Unsupervised clustering combining Recency, Frequency, Monetary (RFM) metrics and Customer Lifetime Value to drive retention.',
      },
      tags: ['Python', 'K-Means', 'RFM', 'CLV', 'scikit-learn'],
    },
    {
      repo: 'monitoreo-canales-bancarios',
      category: 'analytics',
      metric: {
        es: 'ETL Estrella · 3σ · Streamlit · Power BI',
        en: 'Star Schema ETL · 3σ · Streamlit · Power BI',
      },
      title: {
        es: 'Monitoreo de Canales Bancarios',
        en: 'Banking Channels Monitoring',
      },
      description: {
        es: 'Arquitectura ETL en esquema estrella con detección estadística de anomalías (3σ) y visualización ejecutiva en Streamlit y Power BI.',
        en: 'Star-schema ETL pipeline with statistical anomaly detection (3σ) and executive dashboards in Streamlit and Power BI.',
      },
      tags: ['Python', 'ETL', 'Power BI', 'Streamlit', 'SQL'],
    },
    {
      repo: 'prediccion-abandono-clientes',
      category: 'analytics',
      metric: {
        es: 'CRISP-DM · scikit-learn · FastAPI',
        en: 'CRISP-DM · scikit-learn · FastAPI',
      },
      title: {
        es: 'Predicción de Abandono (Churn)',
        en: 'Customer Churn Prediction',
      },
      description: {
        es: 'Modelo predictivo de fuga de clientes bajo metodología CRISP-DM, expuesto como microservicio REST listo para inferencia en FastAPI.',
        en: 'End-to-end customer churn prediction following CRISP-DM, served as a production-ready REST inference microservice with FastAPI.',
      },
      tags: ['CRISP-DM', 'scikit-learn', 'FastAPI', 'Python'],
    },
    {
      repo: 'api-billetera-digital',
      category: 'backend',
      metric: {
        es: 'Java 21 · Spring Boot · PostgreSQL · Docker',
        en: 'Java 21 · Spring Boot · PostgreSQL · Docker',
      },
      title: {
        es: 'API Billetera Digital',
        en: 'Digital Wallet REST API',
      },
      description: {
        es: 'Backend transaccional para cuentas, transferencias e historial con integridad ACID en PostgreSQL, contenedorización Docker y pruebas.',
        en: 'Transactional backend for accounts, transfers, and ledger history with PostgreSQL ACID integrity, Dockerized deployment, and tests.',
      },
      tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Docker'],
    },
    {
      repo: 'conciliacion-bancaria-excel',
      category: 'analytics',
      metric: {
        es: 'Python · Excel fórmulas dinámicas · SQL',
        en: 'Python · Dynamic Excel Formulas · SQL',
      },
      title: {
        es: 'Conciliación Bancaria Automatizada',
        en: 'Automated Bank Reconciliation',
      },
      description: {
        es: 'Automatización de cruces contables y extractos bancarios integrando Python, SQL y libros de Excel con fórmulas dinámicas auditable.',
        en: 'Automated ledger-to-bank statement matching combining Python, SQL queries, and auditable Excel workbooks with dynamic formulas.',
      },
      tags: ['Python', 'Excel', 'SQL', 'Automatización'],
    },
    {
      repo: 'pipeline-datos-aws-serverless',
      category: 'backend',
      metric: {
        es: 'AWS Lambda · S3 · DynamoDB · Terraform',
        en: 'AWS Lambda · S3 · DynamoDB · Terraform',
      },
      title: {
        es: 'Pipeline Serverless de Datos en AWS',
        en: 'AWS Serverless Banking Data Pipeline',
      },
      description: {
        es: 'ETL event-driven en AWS (S3 Raw → Lambda → S3 Curated/Quarantine + DynamoDB) con IaC en Terraform y pruebas locales gratuitas con moto.',
        en: 'Event-driven AWS ETL (S3 Raw → Lambda → S3 Curated/Quarantine + DynamoDB) with Terraform IaC and zero-cost local testing via moto.',
      },
      tags: ['AWS', 'Lambda', 'DynamoDB', 'Terraform', 'Python'],
    },
    {
      repo: 'calidad-datos-bancarios-sql',
      category: 'analytics',
      metric: {
        es: '5 Dimensiones DQ · 12 Reglas SQL · HTML',
        en: '5 DQ Dimensions · 12 SQL Rules · HTML',
      },
      title: {
        es: 'Framework de Calidad de Datos Bancarios',
        en: 'Banking Data Quality Framework',
      },
      description: {
        es: 'Motor declarativo en Python y SQL que audita 49.000 registros sobre 5 dimensiones de calidad, calcula un Health Score ponderado y genera reporte HTML.',
        en: 'Declarative Python + SQL engine auditing 49k records across 5 data quality dimensions with a severity-weighted Health Score and HTML report.',
      },
      tags: ['SQL', 'Data Quality', 'Python', 'DataOps'],
    },
    {
      repo: 'analizador-logs-seguridad',
      category: 'security',
      metric: {
        es: 'MITRE ATT&CK · T1110 · T1190 · T1595 · T1530',
        en: 'MITRE ATT&CK · T1110 · T1190 · T1595 · T1530',
      },
      title: {
        es: 'Analizador de Logs de Seguridad (SOC)',
        en: 'Security Log Analyzer (Blue Team / SOC)',
      },
      description: {
        es: 'Motor SIEM/SOC en Python y SQL que analiza 15.000 logs HTTP/Auth, detecta fuerza bruta, SQLi, XSS, escaneos y exfiltración mapeados a MITRE ATT&CK con reporte HTML.',
        en: 'Python & SQL SIEM/SOC engine parsing 15k HTTP/Auth logs to detect brute force, SQLi, XSS, scanning, and exfiltration mapped to MITRE ATT&CK with an HTML report.',
      },
      tags: ['Cybersecurity', 'MITRE ATT&CK', 'Python', 'SQL', 'SOC'],
    },
    {
      repo: 'pronostico-demanda-cajeros-ml',
      category: 'analytics',
      metric: {
        es: 'WAPE 5.76% · -77.7% Costos Operativos',
        en: 'WAPE 5.76% · -77.7% Operating Costs',
      },
      title: {
        es: 'Pronóstico de Demanda en Cajeros ATM',
        en: 'ATM Cash Demand Forecasting',
      },
      description: {
        es: 'Modelado de series de tiempo con split cronológico, estacionalidad de quincenas y HistGradientBoosting que optimiza recargas de efectivo y genera plan en Excel.',
        en: 'Chronological time-series forecasting capturing payroll seasonality with HistGradientBoosting to optimize cash replenishment and generate Excel schedules.',
      },
      tags: ['Time Series', 'scikit-learn', 'Python', 'Forecasting', 'Excel'],
    },
    {
      repo: 'simulador-credito-react',
      category: 'frontend',
      featured: true,
      liveUrl: 'https://codeuserbelike.github.io/simulador-credito-react/',
      metric: {
        es: 'EA → MV · Amortización · Score/PD/EL · CSV',
        en: 'EA → MV · Amortization · Score/PD/EL · CSV',
      },
      title: {
        es: 'Simulador de Crédito y Riesgo (React)',
        en: 'Credit Risk & Amortization Simulator',
      },
      description: {
        es: 'Aplicación web interactiva en React + TypeScript con conversión de tasa EA a MV, amortización francesa, abonos extra, evaluación DTI/PD/EL y exportación a CSV.',
        en: 'Interactive React + TypeScript web app with Colombian EA-to-MV rate conversion, French amortization, extra payments, DTI/PD/EL risk scoring, and CSV export.',
      },
      tags: ['React', 'TypeScript', 'Recharts', 'Tailwind CSS', 'Vitest'],
    },
    {
      repo: 'consola-ciberseguridad-react',
      category: 'security',
      featured: true,
      liveUrl: 'https://codeuserbelike.github.io/consola-ciberseguridad-react/',
      metric: {
        es: 'Entropía + CSPRNG · JWT · Headers OWASP · CSP',
        en: 'Entropy + CSPRNG · JWT · OWASP Headers · CSP',
      },
      title: {
        es: 'Consola de Ciberseguridad (AppSec)',
        en: 'Cybersecurity AppSec Console (React)',
      },
      description: {
        es: 'Herramienta interactiva 100% en navegador con analizador/generador de contraseñas, auditor JWT, evaluador de headers HTTP OWASP y constructor de CSP.',
        en: '100% client-side AppSec workbench featuring a password entropy analyzer & CSPRNG, JWT auditor, OWASP HTTP headers grader, and live CSP builder.',
      },
      tags: ['React', 'TypeScript', 'OWASP', 'Cybersecurity', 'Vitest'],
    },
    {
      repo: 'auditor-seguridad-owasp',
      category: 'security',
      metric: {
        es: 'OWASP Top 10 · Headers · JWT · Secretos',
        en: 'OWASP Top 10 · Headers · JWT · Secrets',
      },
      title: {
        es: 'Auditor de Seguridad OWASP Top 10',
        en: 'OWASP Top 10 Security Auditor',
      },
      description: {
        es: 'Auditor AppSec en Python que evalúa headers HTTP, detecta JWT inseguros (alg:none, PII, secretos débiles) y escanea secretos en código con entropía de Shannon.',
        en: 'Python AppSec auditor checking HTTP security headers, insecure JWTs (alg:none, PII, weak secrets), and hardcoded secrets via Shannon entropy with a CI gate.',
      },
      tags: ['Python', 'OWASP', 'AppSec', 'JWT', 'DevSecOps'],
    },
    {
      repo: 'escaner-red-auditoria-tls',
      category: 'security',
      metric: {
        es: 'Loopback Guardrail · Puertos TCP · TLS/X.509',
        en: 'Loopback Guardrail · TCP Ports · TLS/X.509',
      },
      title: {
        es: 'Escáner de Red y Auditoría TLS/X.509',
        en: 'Defensive Port Scanner & TLS Auditor',
      },
      description: {
        es: 'Herramienta defensiva en Python limitada por guardrail a localhost que audita puertos TCP concurrentes, protocolos TLS, cifrados débiles y vigencia X.509.',
        en: 'Defensive Python utility with strict loopback guardrails auditing concurrent TCP ports, TLS protocol versions, weak ciphers, and X.509 certificate lifecycles.',
      },
      tags: ['Python', 'Sockets', 'TLS', 'X.509', 'Blue Team'],
    },
    {
      repo: 'ab-testing-campanas-bancarias',
      category: 'analytics',
      metric: {
        es: 'Z-test +1.26 pp (p<0.001) · SRM · ROI 160%',
        en: 'Z-test +1.26 pp (p<0.001) · SRM · 160% ROI',
      },
      title: {
        es: 'A/B Testing Estadístico en Campañas',
        en: 'Statistical A/B Testing for Banking',
      },
      description: {
        es: 'Framework de experimentación sobre 24.000 clientes con potencia/MDE, prueba SRM, Z-test, Mann-Whitney U, guardrails, Bonferroni y proyección financiera en Excel.',
        en: 'Experimentation framework on 24k customers covering power/MDE, SRM check, Z-test, Mann-Whitney U, guardrails, Bonferroni correction, and Excel ROI reporting.',
      },
      tags: ['Python', 'SciPy', 'A/B Testing', 'Statistics', 'Excel'],
    },
    {
      repo: 'auditor-seguridad-aws-iam',
      category: 'security',
      metric: {
        es: 'CIS AWS v3.0 · IAM · Terraform IaC · Bandit',
        en: 'CIS AWS v3.0 · IAM · Terraform IaC · Bandit',
      },
      title: {
        es: 'Auditor de Seguridad AWS IAM y Terraform',
        en: 'AWS IAM & Terraform CIS Security Auditor',
      },
      description: {
        es: 'Escáner CSPM/IaC offline en Python que audita políticas IAM y archivos Terraform (S3, SG, RDS, CloudTrail) bajo CIS AWS Benchmark con reporte HTML y gate CI.',
        en: 'Offline Python CSPM/IaC scanner auditing AWS IAM policies and Terraform configs (S3, SG, RDS, CloudTrail) against CIS AWS Benchmark with HTML report & CI gate.',
      },
      tags: ['AWS', 'Terraform', 'CIS Benchmark', 'DevSecOps', 'Python'],
    },
    {
      repo: 'detector-phishing-urls-ml',
      category: 'security',
      metric: {
        es: 'ROC-AUC 0.98 · Levenshtein · 16 Features · CLI',
        en: 'ROC-AUC 0.98 · Levenshtein · 16 Features · CLI',
      },
      title: {
        es: 'Detector de URLs de Phishing (ML)',
        en: 'Banking Phishing URL Detector (ML)',
      },
      description: {
        es: 'Clasificador de phishing bancario con 16 features léxicas (entropía, typosquatting con Levenshtein, subdominios) y HistGradientBoosting con CLI explicable.',
        en: 'Banking phishing URL classifier combining 16 lexical features (entropy, Levenshtein typosquatting, subdomains) and HistGradientBoosting with an explainable CLI.',
      },
      tags: ['Cybersecurity', 'scikit-learn', 'Python', 'ML', 'AppSec'],
    },
    {
      repo: 'data-warehouse-bancario-sql',
      category: 'analytics',
      metric: {
        es: 'Kimball · SCD Tipo 2 · ETL Idempotente · SQL',
        en: 'Kimball · SCD Type 2 · Idempotent ETL · SQL',
      },
      title: {
        es: 'Data Warehouse Bancario con SCD Tipo 2',
        en: 'Banking Data Warehouse (SCD Type 2)',
      },
      description: {
        es: 'Almacén dimensional Kimball con histórico de clientes SCD Tipo 2 (row_hash), cargas incrementales idempotentes y consultas SQL As-Was vs. As-Is.',
        en: 'Kimball dimensional warehouse with SCD Type 2 customer history (row_hash), idempotent incremental batch loads, and As-Was vs. As-Is point-in-time SQL.',
      },
      tags: ['SQL', 'Data Warehouse', 'SCD Type 2', 'Python', 'ETL'],
    },
    {
      repo: 'escaner-dependencias-sbom',
      category: 'security',
      metric: {
        es: 'CycloneDX 1.5 · CVEs/CVSS v3.1 · PyPI/npm/Maven',
        en: 'CycloneDX 1.5 · CVEs/CVSS v3.1 · PyPI/npm/Maven',
      },
      title: {
        es: 'Generador SBOM y Auditor de CVEs',
        en: 'CycloneDX SBOM & Dependency CVE Auditor',
      },
      description: {
        es: 'Motor SCA offline que parsea requirements.txt, package.json y pom.xml, genera SBOM CycloneDX 1.5, detecta CVEs críticos (Log4Shell, Spring4Shell) y bloquea CI.',
        en: 'Offline SCA engine parsing requirements.txt, package.json & pom.xml to emit CycloneDX 1.5 SBOMs, flag critical CVEs (Log4Shell, Spring4Shell) and enforce CI gates.',
      },
      tags: ['SBOM', 'CycloneDX', 'CVEs', 'DevSecOps', 'Python'],
    },
    {
      repo: 'gestor-cifrado-archivos-aes',
      category: 'security',
      metric: {
        es: 'AES-256-GCM · Scrypt KDF · AAD · HMAC-SHA256',
        en: 'AES-256-GCM · Scrypt KDF · AAD · HMAC-SHA256',
      },
      title: {
        es: 'Gestor de Cifrado Autenticado (AES-256-GCM)',
        en: 'Authenticated File Encryption CLI (AES-256-GCM)',
      },
      description: {
        es: 'CLI de cifrado AEAD con AES-256-GCM, derivación Scrypt, contenedor binario .aenc con verificación de manipulación de 1 bit y manifiestos HMAC-SHA256.',
        en: 'AEAD file encryption CLI built on AES-256-GCM, Scrypt KDF, versioned .aenc binary container with 1-bit tamper rejection, and HMAC-SHA256 backup manifests.',
      },
      tags: ['Cryptography', 'AES-256-GCM', 'Scrypt', 'HMAC', 'Python'],
    },
    {
      repo: 'auditor-seguridad-docker-k8s',
      category: 'security',
      metric: {
        es: 'CIS Docker v1.6 · CIS K8s v1.8 · 15 Controles',
        en: 'CIS Docker v1.6 · CIS K8s v1.8 · 15 Controls',
      },
      title: {
        es: 'Auditor de Seguridad Docker y Kubernetes',
        en: 'Docker & Kubernetes CIS Security Auditor',
      },
      description: {
        es: 'Auditor estático Shift-Left de Dockerfiles y manifiestos Kubernetes (root, privileged, hostNetwork, :latest, secretos, límites) con reporte HTML y gate CI.',
        en: 'Shift-Left static auditor for Dockerfiles and Kubernetes manifests (root, privileged, hostNetwork, :latest, secrets, limits) with HTML report & CI gate.',
      },
      tags: ['Docker', 'Kubernetes', 'CIS Benchmark', 'DevSecOps', 'Python'],
    },
    {
      repo: 'motor-reglas-siem-yaml',
      category: 'security',
      metric: {
        es: 'Detection-as-Code · Sigma YAML · MITRE · 0% FPR',
        en: 'Detection-as-Code · Sigma YAML · MITRE · 0% FPR',
      },
      title: {
        es: 'Motor de Reglas SIEM en YAML (Sigma)',
        en: 'Sigma-Style YAML SIEM Detection Engine',
      },
      description: {
        es: 'Motor Detection-as-Code que evalúa reglas YAML sobre logs CloudTrail, Auth y DNS (Password Spraying, MFA Fatigue, DNS Tunneling) mapeado a MITRE ATT&CK.',
        en: 'Detection-as-Code engine evaluating declarative YAML rules over CloudTrail, Auth & DNS logs (Password Spraying, MFA Fatigue, DNS Tunneling) mapped to MITRE ATT&CK.',
      },
      tags: ['SIEM', 'Sigma', 'MITRE ATT&CK', 'Blue Team', 'YAML', 'Python'],
    },
    {
      repo: 'matriz-mitre-attack-react',
      category: 'security',
      featured: true,
      liveUrl: 'https://codeuserbelike.github.io/matriz-mitre-attack-react/',
      metric: {
        es: '6 Tácticas · 14 Técnicas · Playbooks SOC · Navigator JSON',
        en: '6 Tactics · 14 Techniques · SOC Playbooks · Navigator JSON',
      },
      title: {
        es: 'Matriz MITRE ATT&CK & Playbooks SOC',
        en: 'MITRE ATT&CK Matrix & SOC Playbooks',
      },
      description: {
        es: 'Aplicación interactiva en React + TypeScript que conecta mis 8 repos de seguridad en una matriz MITRE ATT&CK con simulación de brechas, playbooks NIST y exportación Navigator.',
        en: 'Interactive React + TypeScript matrix unifying 8 security repositories under MITRE ATT&CK with live coverage simulation, NIST SOC playbooks, and Navigator JSON export.',
      },
      tags: ['MITRE ATT&CK', 'React', 'TypeScript', 'SOC', 'Blue Team', 'Vitest'],
    },
    {
      repo: 'simulador-firewall-waf-python',
      category: 'security',
      metric: {
        es: 'FastAPI ASGI · Token Bucket · SQLi/XSS/SSRF · BLOCK/MONITOR',
        en: 'FastAPI ASGI · Token Bucket · SQLi/XSS/SSRF · BLOCK/MONITOR',
      },
      title: {
        es: 'Mini-WAF y Rate Limiter (FastAPI)',
        en: 'FastAPI Mini-WAF & Token-Bucket Rate Limiter',
      },
      description: {
        es: 'Middleware ASGI en Python con Rate Limiter Token Bucket, detección OWASP (SQLi, XSS, LFI, SSRF IMDS, bots), anti-evasión por doble encoding y modo sombra MONITOR.',
        en: 'Pure ASGI middleware in Python combining Token-Bucket rate limiting, OWASP attack detection (SQLi, XSS, LFI, IMDS SSRF, bots), double-encoding normalization, and MONITOR shadow mode.',
      },
      tags: ['FastAPI', 'WAF', 'Rate Limiting', 'OWASP', 'AppSec', 'Python'],
    },
    {
      repo: 'auditor-privacidad-pii-dlpscan',
      category: 'security',
      metric: {
        es: 'Ley 1581 · PCI-DSS · Luhn · NIT DIAN · HMAC-SHA256',
        en: 'Ley 1581 · PCI-DSS · Luhn · DIAN NIT · HMAC-SHA256',
      },
      title: {
        es: 'Escáner DLP y Anonimizador PII (Colombia)',
        en: 'Colombian PII DLP Scanner & Anonymizer',
      },
      description: {
        es: 'Motor DLP alineado a Ley 1581 y PCI-DSS con validación Luhn y NIT DIAN módulo 11, enmascaramiento y seudonimización HMAC-SHA256 (0 fugas residuales) y reporte HTML.',
        en: 'DLP scanner aligned with Colombia Ley 1581 & PCI-DSS using Luhn and DIAN mod-11 NIT validation, masking & HMAC-SHA256 pseudonymization (0 residual leaks) and HTML report.',
      },
      tags: ['DLP', 'Ley 1581', 'PCI-DSS', 'Privacy', 'HMAC', 'Python'],
    },
    {
      repo: 'detector-beaconing-red-python',
      category: 'security',
      metric: {
        es: 'C2 Beaconing (F1 1.00) · DGA (F1 0.96) · MITRE T1071/T1568',
        en: 'C2 Beaconing (F1 1.00) · DGA (F1 0.96) · MITRE T1071/T1568',
      },
      title: {
        es: 'Detector de C2 Beaconing y Dominios DGA',
        en: 'C2 Beaconing & DGA Threat Hunting Detector',
      },
      description: {
        es: 'Caza de amenazas de red en Python sobre NetFlow y DNS: detecta C2 Beaconing por jitter/CV y dominios DGA por entropía con listas blancas anti-falsos positivos y reporte SOC.',
        en: 'Network threat hunting engine over NetFlow & DNS detecting C2 Beaconing via jitter/CV and DGA domains via Shannon entropy with allowlists (0% FPR) and SOC HTML report.',
      },
      tags: ['Threat Hunting', 'MITRE ATT&CK', 'C2 Beaconing', 'DGA', 'Statistics', 'Python'],
    },
    {
      repo: 'monitor-drift-modelos-mlops',
      category: 'analytics',
      metric: {
        es: 'PSI · KS · Jensen-Shannon · SR 11-7 · +0.29 ROC-AUC',
        en: 'PSI · KS · Jensen-Shannon · SR 11-7 · +0.29 ROC-AUC',
      },
      title: {
        es: 'Monitor MLOps de Drift y Riesgo de Modelos',
        en: 'MLOps Model Drift & SR 11-7 Risk Monitor',
      },
      description: {
        es: 'Monitoreo MLOps sobre 6 cortes mensuales (12k registros): detecta Data/Concept Drift con PSI, KS y Jensen-Shannon y valida reentrenamiento Champion vs. Challenger (+0.29 ROC-AUC).',
        en: 'Production MLOps monitor across 6 monthly cohorts (12k records) detecting Data & Concept Drift via PSI, KS, and Jensen-Shannon with Champion vs. Challenger retraining (+0.29 ROC-AUC).',
      },
      tags: ['MLOps', 'PSI', 'scikit-learn', 'SciPy', 'Model Risk', 'Python'],
    },
    {
      repo: 'firewall-seguridad-llm-promptguard',
      category: 'security',
      metric: {
        es: 'OWASP LLM Top 10 · F1 98.95% · 0% FP · FastAPI',
        en: 'OWASP LLM Top 10 · F1 98.95% · 0% FPR · FastAPI',
      },
      title: {
        es: 'Firewall de Seguridad para LLMs (PromptGuard)',
        en: 'OWASP LLM Security Firewall (PromptGuard)',
      },
      description: {
        es: 'Guardrail bidireccional en FastAPI contra OWASP LLM Top 10: detecta Prompt Injection directo/RAG/Base64, valida Tool-Calling (LLM06) y filtra fugas Luhn/XSS en salidas (0.18 ms P95).',
        en: 'Bidirectional FastAPI guardrail against OWASP LLM Top 10 detecting direct/RAG/Base64 Prompt Injection, enforcing LLM06 Tool-Calling policies, and redacting Luhn/XSS output leaks (0.18 ms P95).',
      },
      tags: ['AI Security', 'OWASP LLM', 'FastAPI', 'Prompt Injection', 'DLP', 'Python'],
    },
    {
      repo: 'motor-correlacion-fraude-grafos',
      category: 'analytics',
      metric: {
        es: 'AML · Grafos · Smurfing · Layering · F1 100%',
        en: 'AML · Graphs · Smurfing · Layering · F1 100%',
      },
      title: {
        es: 'Motor AML y Correlación de Fraude con Grafos',
        en: 'AML & Fraud Graph Correlation Engine',
      },
      description: {
        es: 'Motor de análisis de grafos en Python puro sobre 4.500 transferencias COP: detecta anillos circulares, smurfing y cuentas mula con propagación de riesgo (F1 100%, 0% FP) y reporte HTML.',
        en: 'Pure-Python graph analytics engine over 4,500 synthetic COP transfers detecting circular layering rings, smurfing hubs, and mule accounts with risk propagation (F1 100%, 0% FPR).',
      },
      tags: ['AML', 'Graph Analytics', 'Fraud Detection', 'Python', 'Statistics'],
    },
    {
      repo: 'pipeline-etl-medallion-sql',
      category: 'analytics',
      metric: {
        es: 'Medallion · Bronze/Silver/Gold · Data Contracts · $0 dif.',
        en: 'Medallion · Bronze/Silver/Gold · Data Contracts · $0 diff',
      },
      title: {
        es: 'Pipeline ETL Medallion Lakehouse (SQL)',
        en: 'Medallion Lakehouse ETL Pipeline (SQL)',
      },
      description: {
        es: 'Arquitectura Bronze → Silver → Gold en Python y SQLite sobre 6.000 eventos: Data Contracts, cuarentena, UPSERT idempotente, linaje SLA y conciliación exacta ($0.00 COP).',
        en: 'Bronze → Silver → Gold pipeline in Python & SQLite over 6,000 events with Data Contracts, quarantine routing, idempotent UPSERT, SLA lineage, and exact $0.00 COP reconciliation.',
      },
      tags: ['ETL', 'Medallion', 'Data Contracts', 'SQLite', 'DataOps', 'Python'],
    },
    {
      repo: 'auditor-rbac-zerotrust-python',
      category: 'security',
      metric: {
        es: 'Zero Trust · RBAC/SoD · IAM Score 71.5 → 100 A · SOX',
        en: 'Zero Trust · RBAC/SoD · IAM Score 71.5 → 100 A · SOX',
      },
      title: {
        es: 'Auditor Zero-Trust, RBAC y Segregación SoD',
        en: 'Zero-Trust, RBAC & SoD IAM Auditor',
      },
      description: {
        es: 'Auditoría IAM alineada a NIST SP 800-207, ISO 27001 y SOX ITGC sobre 350 identidades: detecta combinaciones tóxicas SoD, privilege creep y cuentas zombi (F1 100%) con plan de remediación.',
        en: 'IAM governance auditor aligned with NIST SP 800-207, ISO 27001 & SOX ITGC across 350 identities detecting toxic SoD pairs, privilege creep, and zombie accounts (F1 100%) with remediation plan.',
      },
      tags: ['Zero Trust', 'RBAC', 'IAM', 'SOX', 'ISO 27001', 'Python'],
    },
    {
      repo: 'simulador-respuestas-incidentes-soar',
      category: 'security',
      metric: {
        es: 'SOAR · NIST 800-61 · MTTR −96.4% · SLA 100%',
        en: 'SOAR · NIST 800-61 · MTTR −96.4% · 100% SLA',
      },
      title: {
        es: 'Motor SOAR de Respuesta a Incidentes',
        en: 'SOAR Incident Response Playbook Engine',
      },
      description: {
        es: 'Motor SOAR en Python y YAML con 4 playbooks NIST SP 800-61: modo DRY_RUN/ENFORCE, allowlist anti-falso aislamiento y rollback. Reduce MTTR de 42.9 a 1.6 min (−96.4%).',
        en: 'Python & YAML SOAR engine with 4 NIST SP 800-61 playbooks, DRY_RUN/ENFORCE modes, allowlist protection, and rollback audit trail. Cuts MTTR from 42.9m to 1.6m (−96.4%).',
      },
      tags: ['SOAR', 'YAML', 'NIST 800-61', 'SOC', 'Blue Team', 'Python'],
    },
    {
      repo: 'auditor-contratos-api-openapi',
      category: 'security',
      metric: {
        es: 'OWASP API Top 10 · OpenAPI 3.1 · Legacy 0 F → Hardened 100 A',
        en: 'OWASP API Top 10 · OpenAPI 3.1 · Legacy 0 F → Hardened 100 A',
      },
      title: {
        es: 'Auditor OpenAPI / OWASP API Security Top 10',
        en: 'OpenAPI / OWASP API Security Top 10 Auditor',
      },
      description: {
        es: 'Auditor estático de contratos OpenAPI 3.x con 12 reglas (API1–API9: BOLA, Auth, BOPLA, Rate Limit, BFLA, Misconfig, inventario) y CI gate --min-score. Reporte HTML y Bandit.',
        en: 'Static OpenAPI 3.x contract auditor with 12 rules (API1–API9: BOLA, Auth, BOPLA, Rate Limit, BFLA, Misconfig, inventory) and CI gate --min-score. HTML report & Bandit SAST.',
      },
      tags: ['OWASP API', 'OpenAPI', 'DevSecOps', 'Shift-Left', 'YAML', 'Python'],
    },
    {
      repo: 'optimizador-portafolio-riesgo-var',
      category: 'analytics',
      metric: {
        es: 'Markowitz · VaR/CVaR · Monte Carlo 10k · Kupiec green · Sharpe 0.49',
        en: 'Markowitz · VaR/CVaR · 10k Monte Carlo · Kupiec green · Sharpe 0.49',
      },
      title: {
        es: 'Optimizador de Portafolio y Riesgo (VaR/CVaR)',
        en: 'Portfolio Optimization & Market Risk (VaR/CVaR)',
      },
      description: {
        es: 'Frontera eficiente de Markowitz, Máximo Sharpe y Risk Parity sobre 8 activos sintéticos (5 años). Incluye VaR/CVaR histórico, paramétrico y Monte Carlo + backtesting Kupiec POF (zona Basilea green).',
        en: 'Markowitz efficient frontier, Max Sharpe, and Risk Parity across 8 synthetic assets (5 years). Includes Historical, Parametric & 10k Monte Carlo VaR/CVaR + Kupiec POF backtesting (Basel green zone).',
      },
      tags: ['Quant Finance', 'VaR', 'CVaR', 'Markowitz', 'SciPy', 'Python'],
    },
    {
      repo: 'park-net-backend',
      category: 'backend',
      metric: {
        es: 'FastAPI · MongoDB · JWT · OWASP',
        en: 'FastAPI · MongoDB · JWT · OWASP',
      },
      title: {
        es: 'Park-Net Backend API',
        en: 'Park-Net Backend API',
      },
      description: {
        es: 'API REST asíncrona para gestión de parqueaderos con persistencia en MongoDB, autenticación JWT y controles de seguridad alineados a OWASP.',
        en: 'Asynchronous REST API for smart parking management backed by MongoDB, JWT authentication, and OWASP security controls.',
      },
      tags: ['FastAPI', 'MongoDB', 'JWT', 'OWASP', 'Python'],
    },
  ];

  // Application State
  let currentLang = 'es';
  let currentFilter = 'all';
  let currentQuery = '';

  // DOM References
  const htmlEl = document.documentElement;
  const projectsGrid = document.getElementById('projects-grid');
  const projectSearchInput = document.getElementById('project-search');
  const projectSearchClear = document.getElementById('project-search-clear');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const langToggleBtn = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const menuToggleBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailText = document.getElementById('copy-email-text');
  const yearEl = document.getElementById('year');

  function getSaved(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value !== null ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function setSaved(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  // =========================================================================
  // Theme Management
  // =========================================================================
  function applyTheme(theme) {
    const normalized = theme === 'light' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', normalized);
    setSaved('portfolio_theme', normalized);
    updateThemeAria();
  }

  function updateThemeAria() {
    if (!themeToggleBtn) return;
    const isDark = htmlEl.getAttribute('data-theme') !== 'light';
    const dict = I18N[currentLang];
    themeToggleBtn.setAttribute(
      'aria-label',
      isDark ? dict.aria_theme_to_light : dict.aria_theme_to_dark
    );
  }

  // =========================================================================
  // Language (i18n) Management
  // =========================================================================
  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    htmlEl.setAttribute('lang', currentLang);
    setSaved('portfolio_lang', currentLang);

    const dict = I18N[currentLang];
    document.title = dict.page_title;

    if (langLabel) {
      langLabel.textContent = currentLang.toUpperCase();
    }
    if (langToggleBtn) {
      langToggleBtn.setAttribute('aria-label', dict.aria_lang_toggle);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    updateThemeAria();
    if (projectSearchInput) {
      projectSearchInput.placeholder = dict.search_placeholder;
    }
    renderProjects();
  }

  // =========================================================================
  // Projects Rendering & Filtering
  // =========================================================================
  function updateFilterCounts() {
    const counts = {
      all: PROJECTS.length,
      analytics: PROJECTS.filter((p) => p.category === 'analytics').length,
      security: PROJECTS.filter((p) => p.category === 'security').length,
      backend: PROJECTS.filter((p) => p.category === 'backend').length,
      frontend: PROJECTS.filter((p) => p.category === 'frontend').length,
    };

    document.querySelectorAll('[data-count]').forEach((el) => {
      const key = el.getAttribute('data-count');
      if (key && Object.prototype.hasOwnProperty.call(counts, key)) {
        el.textContent = String(counts[key]);
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderProjects() {
    if (!projectsGrid) return;

    const dict = I18N[currentLang];
    const query = currentQuery.trim().toLowerCase();
    const filtered = PROJECTS.filter((p) => {
      const catOk = currentFilter === 'all' || p.category === currentFilter;
      if (!catOk) return false;
      if (!query) return true;
      const haystack = [
        p.repo,
        p.title[currentLang],
        p.description[currentLang],
        p.metric[currentLang],
        ...p.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      projectsGrid.innerHTML = `<div class="projects-empty"><p>${escapeHtml(dict.search_empty)}</p></div>`;
      return;
    }

    const githubIcon =
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"></path></svg>';

    const externalIcon =
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>';

    projectsGrid.innerHTML = filtered
      .map((project, index) => {
        const catLabel = dict.cat_labels[project.category] || project.category;
        const repoUrl = `${GITHUB_BASE}${project.repo}`;
        const liveBadgeHtml = project.liveUrl
          ? `<span class="project-live-badge"><span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(dict.live_badge)}</span>`
          : '';
        const liveButtonHtml = project.liveUrl
          ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="project-link project-link-demo">${externalIcon}<span>${escapeHtml(dict.btn_demo)}</span></a>`
          : '';
        const tagsHtml = project.tags
          .map((tag) => `<li>${escapeHtml(tag)}</li>`)
          .join('');

        return `
          <article class="project-card${project.featured ? ' featured' : ''}" style="animation-delay: ${Math.min(index * 40, 240)}ms">
            <div class="project-top">
              <span class="project-category mono">${escapeHtml(catLabel)}</span>
              ${liveBadgeHtml}
            </div>
            <h3 class="project-title">${escapeHtml(project.title[currentLang])}</h3>
            <p class="project-repo-slug mono">${escapeHtml(project.repo)}</p>
            <div class="project-metric mono">${escapeHtml(project.metric[currentLang])}</div>
            <p class="project-desc">${escapeHtml(project.description[currentLang])}</p>
            <ul class="project-tags">${tagsHtml}</ul>
            <div class="project-actions">
              ${liveButtonHtml}
              <a href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer" class="project-link project-link-repo">
                ${githubIcon}
                <span>${escapeHtml(dict.btn_repo)}</span>
              </a>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // =========================================================================
  // Mobile Menu
  // =========================================================================
  function setMobileMenu(open) {
    if (!menuToggleBtn || !mobileMenu) return;
    menuToggleBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.hidden = !open;
  }

  // =========================================================================
  // Scroll Reveal & Active Nav Highlighting
  // =========================================================================
  function initObservers() {
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      const sections = document.querySelectorAll('main section[id]');
      const navLinks = document.querySelectorAll('.nav-link');
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
              });
            }
          });
        },
        { rootMargin: '-30% 0px -60% 0px' }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  // =========================================================================
  // Copy Email Utility
  // =========================================================================
  function handleCopyEmail() {
    if (!copyEmailText) return;
    const showCopied = () => {
      copyEmailText.textContent = I18N[currentLang].copied_email;
      setTimeout(() => {
        copyEmailText.textContent = I18N[currentLang].copy_email;
      }, 2200);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL_ADDRESS).then(showCopied).catch(() => {});
    } else {
      const temp = document.createElement('textarea');
      temp.value = EMAIL_ADDRESS;
      temp.setAttribute('readonly', '');
      temp.style.position = 'absolute';
      temp.style.left = '-9999px';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        showCopied();
      } catch {
        // Ignore fallback failure
      }
      document.body.removeChild(temp);
    }
  }

  // =========================================================================
  // Event Listeners & Bootstrap
  // =========================================================================
  function init() {
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const savedTheme = getSaved('portfolio_theme', 'dark');
    const savedLang = getSaved('portfolio_lang', 'es');

    updateFilterCounts();
    applyTheme(savedTheme);
    applyLanguage(savedLang);
    initObservers();

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const next = htmlEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(next);
      });
    }

    if (langToggleBtn) {
      langToggleBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'es' ? 'en' : 'es');
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';
        currentFilter = filter;
        filterButtons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', String(isActive));
        });
        renderProjects();
      });
    });

    if (menuToggleBtn) {
      menuToggleBtn.addEventListener('click', () => {
        const isOpen = menuToggleBtn.getAttribute('aria-expanded') === 'true';
        setMobileMenu(!isOpen);
      });
    }

    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setMobileMenu(false);
      }
    });

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', handleCopyEmail);
    }

    if (projectSearchInput) {
      projectSearchInput.addEventListener('input', () => {
        currentQuery = projectSearchInput.value;
        if (projectSearchClear) {
          projectSearchClear.hidden = currentQuery.length === 0;
        }
        renderProjects();
      });
    }

    if (projectSearchClear && projectSearchInput) {
      projectSearchClear.addEventListener('click', () => {
        projectSearchInput.value = '';
        currentQuery = '';
        projectSearchClear.hidden = true;
        renderProjects();
        projectSearchInput.focus();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
