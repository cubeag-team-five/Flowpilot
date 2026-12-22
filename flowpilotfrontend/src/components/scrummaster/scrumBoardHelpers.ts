export type WorkTypeIconId =
  | 'bug'
  | 'feature'
  | 'story'
  | 'task'
  | 'zap'
  | 'flag'
  | 'layers'
  | 'shield';

export type WorkTypeColorId =
  | 'rose'
  | 'lime'
  | 'emerald'
  | 'blue'
  | 'amber'
  | 'violet'
  | 'slate';

export interface WorkTypeItem {
  id: string;
  label: string;
  icon: WorkTypeIconId;
  color: WorkTypeColorId;
  enabled: boolean;
  builtIn?: boolean;
}

const WORK_TYPES_STORAGE_KEY = 'scrum.board.workTypes';

export const DEFAULT_WORK_TYPES: WorkTypeItem[] = [
  { id: 'BUG', label: 'Bug', icon: 'bug', color: 'rose', enabled: true, builtIn: true },
  { id: 'FEATURE', label: 'Feature', icon: 'feature', color: 'lime', enabled: true, builtIn: true },
  { id: 'STORY', label: 'Story', icon: 'story', color: 'emerald', enabled: true, builtIn: true },
  { id: 'TASK', label: 'Task', icon: 'task', color: 'blue', enabled: true, builtIn: true },
];

export function loadWorkTypes(): WorkTypeItem[] {
  try {
    const raw = window.localStorage.getItem(WORK_TYPES_STORAGE_KEY);
    if (!raw) return DEFAULT_WORK_TYPES;
    const parsed = JSON.parse(raw) as WorkTypeItem[];
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_WORK_TYPES;
    return parsed;
  } catch {
    return DEFAULT_WORK_TYPES;
  }
}

export function saveWorkTypes(items: WorkTypeItem[]): void {
  try {
    window.localStorage.setItem(WORK_TYPES_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Private mode or storage quota
  }
}

export function resolveWorkType(id: string | undefined, items: WorkTypeItem[]): WorkTypeItem {
  const key = (id || 'TASK').toUpperCase();
  return (
    items.find((item) => item.id.toUpperCase() === key) ??
    DEFAULT_WORK_TYPES.find((item) => item.id === key) ??
    DEFAULT_WORK_TYPES[3]
  );
}

export type BoardViewId =
  | 'summary'
  | 'list'
  | 'board'
  | 'timeline'
  | 'calendar'
  | 'goals'
  | 'releases'
  | 'attachments'
  | 'archived'
  | 'shortcuts'
  | 'reports';

const VALID_VIEW_IDS: readonly BoardViewId[] = [
  'summary',
  'list',
  'board',
  'timeline',
  'calendar',
  'goals',
  'releases',
  'attachments',
  'archived',
  'shortcuts',
  'reports',
];

const PINNED_VIEWS_KEY = 'scrum.board.pinnedViews';
const DEFAULT_PINNED_VIEWS: BoardViewId[] = ['summary', 'list', 'board', 'timeline', 'reports'];

export function loadPinnedViews(): BoardViewId[] {
  try {
    const raw = window.localStorage.getItem(PINNED_VIEWS_KEY);
    if (!raw) return DEFAULT_PINNED_VIEWS;
    const parsed = JSON.parse(raw) as BoardViewId[];
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_PINNED_VIEWS;
    const valid = parsed.filter((id) => VALID_VIEW_IDS.includes(id));
    if (!valid.includes('board')) valid.unshift('board');
    return valid;
  } catch {
    return DEFAULT_PINNED_VIEWS;
  }
}

export function savePinnedViews(views: BoardViewId[]): void {
  try {
    window.localStorage.setItem(PINNED_VIEWS_KEY, JSON.stringify(views));
  } catch {
    // ignore storage failures
  }
}
