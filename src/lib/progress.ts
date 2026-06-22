import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuth } from './auth';
import { isSupabaseConfigured, supabase } from './supabase';

/**
 * Per-user learning progress. Intentionally minimal — NO financial data is stored
 * per user (legal constraint, see CLAUDE.md).
 *
 * Expected Supabase table `user_progress`:
 *   user_id uuid, clip_id text, progress_pct int, completed bool
 *   primary key (user_id, clip_id), RLS so users only touch their own rows.
 */
export type ClipProgress = {
  clipId: string;
  progressPct: number;
  completed: boolean;
};

const PROGRESS_KEY = ['progress'] as const;

/** Map of clipId → progress for the signed-in user. */
export function useProgress() {
  const { session } = useAuth();
  const userId = session?.user.id;

  return useQuery({
    queryKey: [...PROGRESS_KEY, userId],
    enabled: Boolean(userId) && isSupabaseConfigured,
    queryFn: async (): Promise<Record<string, ClipProgress>> => {
      const { data, error } = await supabase
        .from('user_progress')
        .select('clip_id, progress_pct, completed')
        .eq('user_id', userId!);
      if (error) throw error;

      const byClip: Record<string, ClipProgress> = {};
      for (const row of data ?? []) {
        byClip[row.clip_id] = {
          clipId: row.clip_id,
          progressPct: row.progress_pct ?? 0,
          completed: Boolean(row.completed),
        };
      }
      return byClip;
    },
  });
}

/** Upserts progress for one clip. */
export function useSaveProgress() {
  const { session } = useAuth();
  const userId = session?.user.id;
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: ClipProgress) => {
      if (!userId) throw new Error('Not signed in.');
      const { error } = await supabase.from('user_progress').upsert(
        {
          user_id: userId,
          clip_id: input.clipId,
          progress_pct: Math.round(input.progressPct),
          completed: input.completed,
        },
        { onConflict: 'user_id,clip_id' },
      );
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [...PROGRESS_KEY, userId] });
    },
  });
}
