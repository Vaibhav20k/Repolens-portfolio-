// Content for the clean terminal-window SVG covers (see ProjectCover.jsx).
// Every number here is taken from the résumé or from the project's entry in portfolioData.js.
// `accent` colours the big number (a different normal colour per project).
// `big` is the one number that matters; keep it to 5 characters or fewer so it fits.

export const projectCovers = {
  DualSentry: {
    accent: '#34d399',
    cmd: 'score --stream transactions',
    big: '0.982',
    unit: 'AUC-ROC · p95 under 50 ms',
    rows: [['F1', '0.899'], ['Precision', '91.4%'], ['Recall', '88.6%'], ['Isolation Forest F1', '0.764']],
  },
  rcai: {
    accent: '#60a5fa',
    cmd: 'bench --suite 74-scenarios',
    big: '72/74',
    unit: 'acceptable benchmark outcomes',
    rows: [['Confident wrong', '0'], ['Faults', 'simulated'], ['Live test', 'DualSentry'], ['Apps', 'Windows · Mac']],
  },
  roomform: {
    accent: '#a78bfa',
    cmd: 'export --room scan',
    big: '4',
    unit: 'export formats',
    rows: [['Formats', 'JSON GLB SVG USDZ'], ['Capture', 'RoomPlan · ARCore'], ['Storage', 'SQLite'], ['API', 'authenticated REST']],
  },
  orbitair: {
    accent: '#fbbf24',
    cmd: 'map --layer air-quality',
    big: '2025',
    unit: 'NASA Space Apps finalist',
    rows: [['Event', 'NASA Space Apps 2025'], ['Result', 'Finalist'], ['Data', 'ground + weather']],
  },
  communityos: {
    accent: '#f472b6',
    cmd: 'deploy --agents swarm',
    big: '1st',
    unit: 'place · Paytm GenAI',
    rows: [['Backend', 'multi-agent FastAPI'], ['Frontend', 'Next.js 15'], ['Search', 'semantic embeddings']],
  },
  jarvis: {
    accent: '#22d3ee',
    cmd: 'run --assistant voice',
    big: '3',
    unit: 'operating systems',
    rows: [['Platforms', 'Win · macOS · Linux'], ['Voice', 'SpeechRecognition'], ['Vision', 'OpenCV'], ['Memory', 'SQLite']],
  },
  leomeo: {
    accent: '#2dd4bf',
    cmd: 'query --corpus satellite',
    big: 'RAG',
    unit: 'over NASA satellite data',
    rows: [['Scrapers', 'Selenium · BS4'], ['Backend', 'async FastAPI'], ['Retrieval', 'vector embeddings']],
  },
  'behaviour-iq': {
    accent: '#f87171',
    cmd: 'detect --graph behavior',
    big: '100%',
    unit: 'offline · local-first',
    rows: [['Model', 'GNN (PyG)'], ['Agents', 'LangGraph'], ['Sources', 'auth · syslog · Docker · CloudTrail']],
  },
  race: {
    accent: '#a3e635',
    cmd: 'pytest --recovery',
    big: '63/63',
    unit: 'tests passing',
    rows: [['Ranking', 'Expected Recovery Value'], ['Safety gates', 'velocity · cooldown · fee caps'], ['Model', 'XGBoost']],
  },
}
