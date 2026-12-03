import { getCollection, type CollectionEntry } from 'astro:content';
import type { IconName } from '../components/ui/Icon.astro';

export type Job = CollectionEntry<'jobs'>;

/** Open jobs only (closed ones are never built), newest first (undated last, then by title). */
export async function getOpenJobs(): Promise<Job[]> {
  const jobs = await getCollection('jobs', ({ data }) => data.open);
  return jobs.sort(
    (a, b) => (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0) || a.data.title.localeCompare(b.data.title),
  );
}

/** Chips shown on job cards, the job header and the summary card. */
export function jobChips(job: Job): { icon: IconName; label: string; name: string }[] {
  const { type, department, location, experience } = job.data;
  return [
    { icon: 'briefcase', label: type, name: 'Type' },
    { icon: 'layers', label: department, name: 'Department' },
    { icon: 'map-pin', label: location, name: 'Location' },
    { icon: 'trending-up', label: experience, name: 'Experience' },
  ];
}

/** schema.org JobPosting employmentType. */
export const employmentType: Record<Job['data']['type'], string> = {
  'Full-time': 'FULL_TIME',
  'Part-time': 'PART_TIME',
  Internship: 'INTERN',
  Contract: 'CONTRACTOR',
};

export const formatDeadline = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
