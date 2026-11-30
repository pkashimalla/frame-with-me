import type { CursorPage, OfferMode, Page } from '../types';

export type TimedFunction = {
  label: string;
  date: string;
  startMin: number;
  endMin: number;
};

export type NewJob = {
  studioUserId: string;
  name: string;
  eventTypes: string[];
  venueArea: string;
  roleNeeded: string;
  rateOfferedInr: number;
  notes?: string;
  offerMode: OfferMode;
  acceptWindowSec: number;
  functionDates: TimedFunction[];
};

export type JobSummary = {
  id: string;
  name: string;
  status: string;
  roleNeeded: string;
  rateOfferedInr: number;
};

export type JobDetail = JobSummary & {
  studioUserId: string;
  eventTypes: string[];
  venueArea: string;
  notes?: string;
  offerMode: OfferMode;
  acceptWindowSec: number;
  functionDates: TimedFunction[];
};

export type Job = JobDetail;

export interface JobRepository {
  create(job: NewJob): Promise<Job>;
  listByStudio(studioId: string, page: CursorPage): Promise<Page<JobSummary>>;
  getDetail(jobId: string): Promise<JobDetail | null>;
}
