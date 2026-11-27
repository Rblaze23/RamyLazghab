// French translation of src/content/site.js.
// Same shape, same keys. Technology names stay in English because that is how
// they are written in French job listings too.

const siteFr = {
  name: 'Ramy Lazghab',
  role: 'Ingénieur IA & Machine Learning',
  headline: 'Je construis des systèmes LLM et d’IA agentique prêts pour la production, qui transforment des données éparses en décisions.',
  headlineAccent: 'qui transforment des données éparses en décisions.',
  tagline: 'J’ai conçu et mis en production des systèmes de veille réglementaire, de surveillance et de prévision pour plusieurs industries.',
  location: 'Basé à Paris, France. Ouvert à la mobilité.',
  email: 'ramy.lazghab@dauphine.eu',

  links: {
    github: 'https://github.com/Rblaze23',
    linkedin: 'https://www.linkedin.com/in/ramy-lazghab-1464a8201/',
    cv: '/assets/Resume-FR.pdf',
  },

  cvFileName: 'Ramy_Lazghab_CV_FR.pdf',

  about: [
    'Je suis ingénieur IA & Machine Learning, spécialisé dans les systèmes de production fondés sur les LLM, l’IA agentique et le RAG. Je conçois des plateformes de bout en bout qui associent intelligence documentaire, prévision et orchestration multi-agents pour répondre à de vrais besoins métier.',
    'J’ai récemment conçu des systèmes de veille réglementaire, de surveillance et de prévision au service de plusieurs industries. Le travail couvrait la recherche documentaire sur de larges corpus, des agents autonomes collectant des signaux en continu, et des modèles de machine learning dont les résultats doivent rester compréhensibles par des spécialistes qui ne sont pas data scientists.',
    'Master Intelligence Artificielle & Science des Données, Université Paris Dauphine-PSL (2024 à 2026, diplômé en novembre 2026). Licence en Génie Informatique (IoT), Faculté des Sciences de Tunis.',
  ],

  languages: 'Anglais : courant · Français : courant',

  skills: [
    {
      group: 'IA générative & LLM',
      items: ['LLMs', 'RAG', 'IA agentique', 'Systèmes multi-agents', 'LangChain', 'LangGraph',
              'MCP', 'LangSmith', 'Anthropic API', 'OpenAI API', 'Prompt Engineering', 'Évaluation LLM-as-a-Judge'],
    },
    {
      group: 'Machine Learning',
      items: ['Régression logistique', 'Random Forest', 'Arbres de décision', 'SVM',
              'XGBoost', 'LightGBM', 'NLP', 'Feature Engineering', 'ACP', 'SHAP', 'scikit-learn'],
    },
    {
      group: 'Deep Learning & apprentissage par renforcement',
      items: ['Réseaux de neurones', 'CNN', 'Transformers', 'BERT', 'PyTorch', 'TensorFlow',
              'Hugging Face', 'Apprentissage par renforcement', 'A2C'],
    },
    {
      group: 'MLOps & outils',
      items: ['FastAPI', 'API REST', 'Docker', 'Git', 'CI/CD', 'MLflow', 'Langfuse', 'Streamlit', 'Next.js', 'Prisma'],
    },
    {
      group: 'Cloud & données',
      items: ['Vertex AI (GCP)', 'BigQuery ML', 'Cloud Run', 'Spark',
              'PostgreSQL', 'Neo4j', 'FAISS', 'Qdrant', 'Pandas', 'NumPy'],
    },
    {
      group: 'Programmation',
      items: ['Python', 'SQL', 'Java', 'JavaScript', 'TypeScript', 'C', 'R'],
    },
  ],

  // Faits compacts pour la colonne de droite. Tout y est déjà dit ailleurs sur
  // la page ; cela garde l’essentiel à l’écran pendant la lecture.
  glance: [
    { label: 'Formation',    value: 'Master Intelligence Artificielle & Science des Données, Paris Dauphine-PSL (diplômé nov. 2026)' },
    { label: 'Basé à',       value: 'Paris, France. Ouvert à la mobilité.' },
    { label: 'Langues',      value: 'Anglais courant · Français courant' },
    { label: 'En ce moment', value: 'Ouvert aux postes d’ingénieur IA & ML à Paris ou en mobilité' },
  ],

  certifications: [
    { name: 'LangChain Academy', issuer: 'LangChain', mark: 'LC',
      url: 'https://academy.langchain.com/certificates/nqrsewnhol' },
    { name: 'BigQuery ML', issuer: 'Google Cloud', mark: 'GC',
      url: 'https://www.credly.com/badges/9ec1dc8b-494f-42ee-a314-ba30b40342de/public_url' },
  ],

  achievements: [
    { result: '3e place', title: 'RAISE Summit AI Hackathon', detail: 'Paris', url: null },
    { result: 'Lauréat', title: 'Hack for Good', detail: 'MoodSync, un assistant temps réel pour psychologues', url: null },
    { result: 'Participant', title: 'EY Hack for Smart Insurance', detail: 'InsurAI', url: 'https://github.com/Rblaze23/InsurAI' },
    { result: 'Compétiteur', title: 'IEEE Xtreme 15.0 & 16.0', detail: 'Concours mondial de programmation de 24 heures', url: null },
  ],
};

export default siteFr;
