import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Platform, SavedProfile, UserProfileSummary } from "@/types";
import { savedProfileKey } from "@/types";

interface ListState {
  /** Keyed by `${platform}:${user_id}` so the same person on two platforms is two entries. */
  items: Record<string, SavedProfile>;
  addProfile: (profile: UserProfileSummary, platform: Platform) => void;
  removeProfile: (key: string) => void;
  toggleProfile: (profile: UserProfileSummary, platform: Platform) => void;
  isSaved: (platform: Platform, userId: string) => boolean;
  clear: () => void;
}

export const useListStore = create<ListState>()(
  persist(
    (set, get) => ({
      items: {},

      addProfile: (profile, platform) => {
        const key = savedProfileKey(platform, profile.user_id);
        if (get().items[key]) return; // duplicate guard
        set((state) => ({
          items: {
            ...state.items,
            [key]: { ...profile, platform, savedAt: Date.now() },
          },
        }));
      },

      removeProfile: (key) => {
        set((state) => {
          if (!(key in state.items)) return state;
          const next = { ...state.items };
          delete next[key];
          return { items: next };
        });
      },

      toggleProfile: (profile, platform) => {
        const key = savedProfileKey(platform, profile.user_id);
        if (get().items[key]) {
          get().removeProfile(key);
        } else {
          get().addProfile(profile, platform);
        }
      },

      isSaved: (platform, userId) =>
        Boolean(get().items[savedProfileKey(platform, userId)]),

      clear: () => set({ items: {} }),
    }),
    {
      name: "wobb.shortlist", // localStorage key — keeps the list across refreshes
      version: 1,
    }
  )
);

/** Selector: saved profiles as an array, newest first. Use with useListStore(selectSavedList). */
export function selectSavedList(state: ListState): SavedProfile[] {
  return Object.values(state.items).sort((a, b) => b.savedAt - a.savedAt);
}

export function selectListCount(state: ListState): number {
  return Object.keys(state.items).length;
}
