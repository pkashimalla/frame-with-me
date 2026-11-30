import type { NewJob } from '../ports/JobRepository';

export function validateCallSheet(job: NewJob): NewJob {
  if (!job.studioUserId) throw new Error('studio_required');
  if (!job.name.trim()) throw new Error('job_name_required');
  if (!job.roleNeeded.trim()) throw new Error('role_required');
  if (job.rateOfferedInr < 0) throw new Error('invalid_rate');
  if (!job.functionDates.length) throw new Error('dates_required');
  for (const fd of job.functionDates) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fd.date)) throw new Error('invalid_date');
    if (!Number.isFinite(fd.startMin) || !Number.isFinite(fd.endMin)) {
      throw new Error('invalid_time');
    }
    if (fd.startMin < 0 || fd.startMin > 1439) throw new Error('invalid_start');
    if (fd.endMin < 1 || fd.endMin > 1440) throw new Error('invalid_end');
    if (fd.endMin <= fd.startMin) throw new Error('end_before_start');
  }
  if (job.acceptWindowSec < 60) throw new Error('accept_window_too_short');
  return job;
}

/** UI helper: start + duration minutes → endMin. */
export function endMinFromDuration(startMin: number, durationMin: number): number {
  if (durationMin <= 0) throw new Error('invalid_duration');
  const end = startMin + durationMin;
  if (end > 1440) throw new Error('end_past_midnight');
  return end;
}
