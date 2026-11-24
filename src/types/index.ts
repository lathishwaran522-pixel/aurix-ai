export type UserRole = 'owner' | 'admin' | 'public';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  preferences: {
    language: string;
    curriculum: 'CBSE' | 'ICSE' | 'STATE' | 'COLLEGE' | 'PROFESSIONAL';
    educationLevel: 'beginner' | 'intermediate' | 'advanced' | 'professional';
    voiceEnabled: boolean;
    voiceId: string;
    wakeWord: boolean;
    animationQuality: 'low' | 'standard' | 'high';
    reducedMotion: boolean;
    soundEffects: boolean;
  };
}

export type AIMode = 'student' | 'professional' | 'jarvis';

export type AgentType = 
  | 'supervisor'
  | 'accountancy'
  | 'economics'
  | 'business'
  | 'finance'
  | 'market'
  | 'document'
  | 'teacher'
  | 'verifier';

export interface VerificationInfo {
  isVerified: boolean;
  status: 'VERIFIED' | 'UNVERIFIED' | 'DISCREPANCY_DETECTED' | 'CHECKING';
  message: string;
  mathChecksPassed?: number;
  totalMathChecks?: number;
}

export interface StructuredAccountingResult {
  givenInformation?: string[];
  requiredCalculation?: string;
  formula?: string;
  workingNotes?: string[];
  finalAnswer?: string;
  verification?: VerificationInfo;
  tableData?: {
    headers: string[];
    rows: (string | number)[][];
    totals?: (string | number)[];
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  mode: AIMode;
  agent?: AgentType;
  model?: string;
  structuredData?: StructuredAccountingResult;
  verification?: VerificationInfo;
  isStreaming?: boolean;
  attachments?: { name: string; size: number; type: string }[];
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  mode: AIMode;
  messages: ChatMessage[];
  pinned?: boolean;
}

export interface UploadedDoc {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadedAt: string;
  status: 'uploading' | 'processing' | 'indexed' | 'error';
  category: string;
  extractedSummary?: string;
  tokenCount?: number;
  isVerifiedKnowledge?: boolean;
}

export interface PersonalMemoryItem {
  id: string;
  key: string;
  value: string;
  category: 'preference' | 'project' | 'financial_goal' | 'learning_note';
  updatedAt: string;
}

export interface ModelRegistryItem {
  id: string;
  name: string;
  provider: 'gemini' | 'anthropic' | 'openai' | 'huggingface' | 'vllm' | 'local';
  version: string;
  type: 'base' | 'fine-tuned' | 'agent-specialised';
  parameterSize: string;
  status: 'active' | 'standby' | 'training' | 'deprecated';
  evaluationScore: number;
  accuracyRate: number;
  hallucinationRate: number;
  lastUpdated: string;
}

export interface DatasetItem {
  id: string;
  name: string;
  subject: 'accountancy' | 'economics' | 'business' | 'finance' | 'market';
  sampleCount: number;
  fileFormat: 'jsonl' | 'json' | 'csv';
  status: 'approved' | 'pending_review' | 'raw';
  uploadedAt: string;
}

export interface TrainingJob {
  id: string;
  jobName: string;
  baseModel: string;
  datasetId: string;
  status: 'idle' | 'running' | 'completed' | 'failed' | 'cancelled';
  epochs: number;
  currentEpoch: number;
  batchSize: number;
  learningRate: number;
  loss: number;
  progressPct: number;
  startedAt: string;
  finishedAt?: string;
  logs: string[];
  evaluationScore?: number;
}
