export interface ConceptSpec {
  title: string;
  meaning: string;
  howItWorks: string;
  example: string;
  terms: { term: string; definition: string }[];
}

export interface MistakeSpec {
  mistake: string;
  why: string;
  fix: string;
}

export interface TopicBlueprint {
  id: string;
  audience: string;
  priorKnowledge: string;
  toolAlternatives: string;
  introMeaning: string;
  whyMatters: string;
  realLifeScenario: string;
  objectives: [string, string, string, string];
  concepts: [ConceptSpec, ConceptSpec, ...ConceptSpec[]];
  table?: {
    headers: string[];
    rows: string[][];
  };
  realWorldCase: {
    label: string;
    example: string;
    ventureTieIn?: {
      brandId: 'bella-cult' | 'carmen' | 'essenora';
      brandName: 'BELLA CULT' | 'CARMEN' | 'ESSÉNORA';
      statusNote: 'Learning Example' | 'Planned Venture Activity';
      application: string;
    };
  };
  demo: {
    title: string;
    tools: string[];
    sampleInput: string;
    steps: string[];
    expectedOutput: string;
    aiPrompt: string;
    troubleshooting: string;
  };
  activity: {
    title: string;
    objective: string;
    scenario: string;
    actions: string[];
    expectedOutput: string;
    reflection: string;
  };
  mistakes: [MistakeSpec, MistakeSpec, ...MistakeSpec[]];
  takeaways: [string, string, string, ...string[]];
  assignment: {
    title: string;
    brief: string;
    deliverable: string;
    submissionChecklist: string[];
  };
  quiz: {
    mcqQuestion: string;
    mcqOptions: [string, string, string, string];
    mcqCorrectIndex: number;
    mcqExplanation: string;
    tfStatement: string;
    tfIsTrue: boolean;
    tfExplanation: string;
    scenarioQuestion: string;
    scenarioOptions: [string, string, string, string];
    scenarioCorrectIndex: number;
    scenarioExplanation: string;
    shortQuestion: string;
    shortAnswer: string;
  };
  externalKeys: string[];
  relatedIds: string[];
}
