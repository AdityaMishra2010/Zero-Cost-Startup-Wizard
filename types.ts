
export enum AppStep {
  LANDING,
  FORM,
  LOADING,
  RESULTS,
  ERROR,
}

export interface Idea {
  name: string;
  description: string;
  monetization: string[];
  freeTools: string[];
  firstSteps: string[];
}

export interface FormData {
  skills: string;
  interests: string;
  timeCommitment: string;
}
