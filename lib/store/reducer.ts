import { defaultPreferences, seedCollections, seedHistory, seedSavedItems } from '@/lib/data/seed';
import type {
  Collection,
  HistoryEntry,
  Preferences,
  SavedItem,
  SavedItemInput,
  SearchKind,
} from '@/lib/types';

export interface LucidState {
  history: HistoryEntry[];
  saved: SavedItem[];
  collections: Collection[];
  preferences: Preferences;
}

export type LucidAction =
  | { type: 'recordSearch'; query: string; mode: SearchKind; id: string; createdAt: string }
  | { type: 'removeHistoryEntry'; id: string }
  | { type: 'clearHistory' }
  | { type: 'toggleSaved'; item: SavedItemInput; savedAt: string }
  | { type: 'removeSaved'; id: string }
  | { type: 'toggleBookmark'; id: string }
  | { type: 'setNote'; id: string; note: string }
  | { type: 'toggleCollectionMembership'; id: string; collectionId: string }
  | { type: 'createCollection'; collection: Collection }
  | { type: 'deleteCollection'; id: string }
  | { type: 'updatePreferences'; patch: Partial<Preferences> }
  | { type: 'clearPersonalData' };

const HISTORY_LIMIT = 50;

export function savedItemId(item: Pick<SavedItemInput, 'kind' | 'refId'>): string {
  return `${item.kind}:${item.refId}`;
}

export function createInitialState(): LucidState {
  return {
    history: seedHistory,
    saved: seedSavedItems,
    collections: seedCollections,
    preferences: defaultPreferences,
  };
}

function updateSaved(state: LucidState, id: string, update: (item: SavedItem) => SavedItem): LucidState {
  return {
    ...state,
    saved: state.saved.map((item) => (item.id === id ? update(item) : item)),
  };
}

export function lucidReducer(state: LucidState, action: LucidAction): LucidState {
  switch (action.type) {
    case 'recordSearch': {
      if (!state.preferences.historyEnabled || !action.query.trim()) return state;
      const query = action.query.trim();
      const withoutDuplicate = state.history.filter(
        (entry) => !(entry.query.toLowerCase() === query.toLowerCase() && entry.mode === action.mode),
      );
      const entry: HistoryEntry = { id: action.id, query, mode: action.mode, createdAt: action.createdAt };
      return { ...state, history: [entry, ...withoutDuplicate].slice(0, HISTORY_LIMIT) };
    }
    case 'removeHistoryEntry':
      return { ...state, history: state.history.filter((entry) => entry.id !== action.id) };
    case 'clearHistory':
      return { ...state, history: [] };
    case 'toggleSaved': {
      const id = savedItemId(action.item);
      if (state.saved.some((item) => item.id === id)) {
        return { ...state, saved: state.saved.filter((item) => item.id !== id) };
      }
      const saved: SavedItem = { ...action.item, id, note: '', bookmarked: false, collectionIds: [], savedAt: action.savedAt };
      return { ...state, saved: [saved, ...state.saved] };
    }
    case 'removeSaved':
      return { ...state, saved: state.saved.filter((item) => item.id !== action.id) };
    case 'toggleBookmark':
      return updateSaved(state, action.id, (item) => ({ ...item, bookmarked: !item.bookmarked }));
    case 'setNote':
      return updateSaved(state, action.id, (item) => ({ ...item, note: action.note }));
    case 'toggleCollectionMembership':
      return updateSaved(state, action.id, (item) => {
        const has = item.collectionIds.includes(action.collectionId);
        return {
          ...item,
          collectionIds: has
            ? item.collectionIds.filter((collectionId) => collectionId !== action.collectionId)
            : [...item.collectionIds, action.collectionId],
        };
      });
    case 'createCollection':
      return { ...state, collections: [...state.collections, action.collection] };
    case 'deleteCollection':
      return {
        ...state,
        collections: state.collections.filter((collection) => collection.id !== action.id),
        saved: state.saved.map((item) => ({
          ...item,
          collectionIds: item.collectionIds.filter((collectionId) => collectionId !== action.id),
        })),
      };
    case 'updatePreferences':
      return { ...state, preferences: { ...state.preferences, ...action.patch } };
    case 'clearPersonalData':
      return { ...state, history: [], saved: [], collections: [] };
    default:
      return state;
  }
}
