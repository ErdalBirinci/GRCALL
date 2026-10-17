import type { LibraryState } from './library';

/**
 * A workshop assignment that needs no server.
 *
 * An instructor shares a link such as
 * `/trainings?assign=GDPR-Comic-Quest,ISO-27001-Chronicles&due=2026-11-01&title=Q4%20onboarding`.
 * The hub shows the list, the student's own completions and a CSV export. Nothing is uploaded
 * and nothing is verified: the record is the student's local one, and the panel says so.
 *
 * Parsing is deliberately strict about slugs — unknown ones are dropped rather than shown as
 * missing work — and lenient about everything else, because a malformed shared link should
 * still open the hub instead of an error page.
 */

export const MAX_ASSIGNMENT_SLUGS = 60;
const MAX_TITLE = 80;

export interface Assignment {
  /** Empty when the link carried no title; the panel supplies a translated fallback. */
  title: string;
  /** Epoch ms of the local end of the due day, or null when the link had none. */
  dueAt: number | null;
  slugs: string[];
}

function localDate(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day, 23, 59, 59, 999);
  // Reject impossible dates instead of letting JavaScript roll them into the next month.
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date.getTime();
}

export function parseAssignment(
  search: string,
  known: ReadonlySet<string>
): Assignment | null {
  const params = new URLSearchParams(search);
  const raw = params.get('assign');
  if (!raw) return null;

  const slugs: string[] = [];
  for (const part of raw.split(',')) {
    const slug = part.trim();
    if (slug === '' || !known.has(slug) || slugs.includes(slug)) continue;
    if (slugs.length >= MAX_ASSIGNMENT_SLUGS) break;
    slugs.push(slug);
  }
  if (slugs.length === 0) return null;

  const rawDue = params.get('due');
  const dueAt = rawDue ? localDate(rawDue) : null;
  const title = (params.get('title') ?? '').replace(/\s+/g, ' ').trim().slice(0, MAX_TITLE);

  return { title, dueAt, slugs };
}

export interface AssignmentProgress {
  done: number;
  total: number;
  /** Trainings in the assignment the reader has completed. */
  completed: string[];
}

export function assignmentProgress(
  assignment: Assignment,
  state: LibraryState
): AssignmentProgress {
  const completed = assignment.slugs.filter((slug) => state.completed.includes(slug));
  return { done: completed.length, total: assignment.slugs.length, completed };
}

function cell(value: string | number): string {
  const text = String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/**
 * One row per assigned training, in the link's order.
 *
 * A leading BOM keeps Excel from mangling non-ASCII titles; the dates are ISO so a spreadsheet
 * recognises them. `recorded_by` repeats whether the reader or the simulation recorded it,
 * because the two are not the same evidence.
 */
export function assignmentCsv(
  assignment: Assignment,
  state: LibraryState,
  titleFor: (slug: string) => string
): string {
  const header = ['slug', 'title', 'completed', 'recorded_by', 'completed_at'];
  const rows = assignment.slugs.map((slug) => {
    const complete = state.completed.includes(slug);
    const at = state.completedAt?.[slug] ?? 0;
    return [
      slug,
      titleFor(slug),
      complete ? 'yes' : 'no',
      complete ? (state.completedBy[slug] ?? 'self') : '',
      complete && at > 0 ? new Date(at).toISOString() : '',
    ];
  });
  return `\uFEFF${[header, ...rows].map((row) => row.map(cell).join(',')).join('\r\n')}\r\n`;
}

export function assignmentFilename(assignment: Assignment, at = new Date()): string {
  const base = assignment.title
    ? assignment.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    : 'assignment';
  const day = at.toISOString().slice(0, 10);
  return `${base.slice(0, 40) || 'assignment'}-${day}.csv`;
}
