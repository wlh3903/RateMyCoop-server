export const Industries = {
  TECHNOLOGY: 'Technology'
} as const;

export type Industry = typeof Industries[keyof typeof Industries];

export interface CreateCompanyRequest {
  name: string;
  website: string;
  industries: Industry[];
  description: string;
  locations: string[];
}