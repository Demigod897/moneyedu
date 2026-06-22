import { useEventListener } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import YoutubePlayer, { PLAYER_STATES, type YoutubeIframeRef } from 'react-native-youtube-iframe';

import { Icon } from './Icon';
import type { Clip } from '@/data/clips';
import { colors } from '@/theme/tokens';

export type ClipPlayerProps = {
  clip: Clip;
  /** Fraction watched, 0..1. */
  onProgress?: (fraction: number) => void;
  /** Fired once when playback reaches the end. */
  onEnded?: () => void;
};

/**
 * `<ClipPlayer>` abstraction (see CLAUDE.md tech stack): YouTube clips play via
 * react-native-youtube-iframe, HLS/MP4 clips via expo-video. No auto-play — playback
 * starts on a user gesture. The web build uses lighter primitives (see ClipPlayer.web.tsx).
 */
export function ClipPlayer({ clip, onProgress, onEnded }: ClipPlayerProps) {
  if (clip.source === 'youtube') {
    return <YouTubeClip clip={clip} onProgress={onProgress} onEnded={onEnded} />;
  }
  return <StreamClip clip={clip} onProgress={onProgress} onEnded={onEnded} />;
}

function Frame({ children }: { children: React.ReactNode }) {
  return <View className="aspect-video w-full overflow-hidden rounded-card bg-black">{children}</View>;
}

function PlaybackError({ onRetry }: { onRetry: () => void }) {
  return (
    <View className="aspect-video w-full items-center justify-center rounded-card bg-muted px-6">
      <Icon name="error-outline" size={28} color={colors.textSecondary} />
      <Text className="mt-2 text-center font-inter text-caption text-text-secondary">
        Playback interrupted. Your progress is saved.
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={onRetry}
        className="mt-3 rounded-button bg-cta px-4 py-2 active:opacity-90"
      >
        <Text className="font-inter-semibold text-caption text-white">Retry</Text>
      </Pressable>
    </View>
  );
}

/** HLS/MP4 via expo-video. */
function StreamClip({ clip, onProgress, onEnded }: ClipPlayerProps) {
  const [errored, setErrored] = useState(false);
  const endedRef = useRef(false);

  const player = useVideoPlayer(clip.videoRef, (p) => {
    p.timeUpdateEventInterval = 0.5;
  });

  useEventListener(player, 'timeUpdate', ({ currentTime }) => {
    const { duration } = player;
    if (duration > 0) onProgress?.(Math.min(currentTime / duration, 1));
  });

  useEventListener(player, 'playToEnd', () => {
    if (endedRef.current) return;
    endedRef.current = true;
    onProgress?.(1);
    onEnded?.();
  });

  useEventListener(player, 'statusChange', ({ status }) => {
    if (status === 'error') setErrored(true);
  });

  if (errored) {
    return (
      <PlaybackError
        onRetry={() => {
          setErrored(false);
          player.replace(clip.videoRef);
        }}
      />
    );
  }

  return (
    <Frame>
      <VideoView
        style={{ width: '100%', height: '100%' }}
        player={player}
        fullscreenOptions={{ enable: true }}
        nativeControls
        contentFit="contain"
      />
    </Frame>
  );
}

/** YouTube via react-native-youtube-iframe. Progress is polled while playing. */
function YouTubeClip({ clip, onProgress, onEnded }: ClipPlayerProps) {
  const ref = useRef<YoutubeIframeRef | null>(null);
  const endedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [width, setWidth] = useState(0);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(async () => {
      try {
        const current = await ref.current?.getCurrentTime();
        const duration = await ref.current?.getDuration();
        if (current != null && duration && duration > 0) {
          onProgress?.(Math.min(current / duration, 1));
        }
      } catch {
        // transient bridge errors while seeking/buffering — ignore.
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [playing, onProgress]);

  const onChangeState = useCallback(
    (state: PLAYER_STATES) => {
      if (state === PLAYER_STATES.PLAYING) setPlaying(true);
      else if (state === PLAYER_STATES.PAUSED) setPlaying(false);
      else if (state === PLAYER_STATES.ENDED) {
        setPlaying(false);
        if (endedRef.current) return;
        endedRef.current = true;
        onProgress?.(1);
        onEnded?.();
      }
    },
    [onProgress, onEnded],
  );

  if (errored) {
    return <PlaybackError onRetry={() => setErrored(false)} />;
  }

  const height = width > 0 ? Math.round((width * 9) / 16) : 0;

  return (
    <View
      className="aspect-video w-full overflow-hidden rounded-card bg-black"
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
    >
      {height > 0 ? (
        <YoutubePlayer
          ref={ref}
          height={height}
          width={width}
          videoId={clip.videoRef}
          play={playing}
          onChangeState={onChangeState}
          onError={() => setErrored(true)}
          initialPlayerParams={{ controls: true, rel: false }}
        />
      ) : null}
    </View>
  );
}
