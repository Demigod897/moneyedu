import { useEventListener } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useRef } from 'react';
import { View } from 'react-native';

import type { ClipPlayerProps } from './ClipPlayer';

/**
 * Web build of `<ClipPlayer>`. Avoids react-native-webview (no web support): YouTube clips
 * use a plain embed iframe, HLS/MP4 clips use expo-video (web-supported). The web player is
 * Phase-2 polish — auto-advance is wired for stream clips; YouTube auto-advance is native-only.
 */
export function ClipPlayer({ clip, onProgress, onEnded, startAtFraction, paused }: ClipPlayerProps) {
  if (clip.source === 'youtube') {
    // The plain embed can't read duration, so resume is approximated from durationMin.
    const startSeconds =
      startAtFraction && startAtFraction > 0
        ? Math.floor(Math.min(startAtFraction, 0.99) * clip.durationMin * 60)
        : 0;
    const src =
      `https://www.youtube-nocookie.com/embed/${clip.videoRef}?rel=0` +
      (startSeconds > 0 ? `&start=${startSeconds}` : '');
    return (
      <View className="aspect-video w-full overflow-hidden rounded-card bg-black">
        <iframe
          title={clip.title}
          src={src}
          style={{ width: '100%', height: '100%', border: 0 }}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </View>
    );
  }
  return (
    <StreamClip
      clip={clip}
      onProgress={onProgress}
      onEnded={onEnded}
      startAtFraction={startAtFraction}
      paused={paused}
    />
  );
}

function StreamClip({ clip, onProgress, onEnded, startAtFraction, paused }: ClipPlayerProps) {
  const endedRef = useRef(false);
  const seekedRef = useRef(false);
  const player = useVideoPlayer(clip.videoRef, (p) => {
    p.timeUpdateEventInterval = 0.5;
  });

  // Pause when the screen asks (e.g. the anti-fraud overlay on focus loss).
  useEffect(() => {
    if (paused) player.pause();
  }, [paused, player]);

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

  // Resume once the media is ready (clamped below the very end). expo-video seeks by
  // assigning currentTime on the stable native player — its only absolute-seek API, so
  // the compiler's immutability rule is suppressed for this listener.
  /* eslint-disable react-hooks/immutability */
  useEventListener(player, 'statusChange', ({ status }) => {
    if (status !== 'readyToPlay' || seekedRef.current) return;
    const { duration } = player;
    if (!startAtFraction || startAtFraction <= 0 || duration <= 0) return;
    seekedRef.current = true;
    player.currentTime = Math.min(startAtFraction, 0.99) * duration;
  });
  /* eslint-enable react-hooks/immutability */

  return (
    <View className="aspect-video w-full overflow-hidden rounded-card bg-black">
      <VideoView
        style={{ width: '100%', height: '100%' }}
        player={player}
        fullscreenOptions={{ enable: true }}
        nativeControls
        contentFit="contain"
        playsInline
      />
    </View>
  );
}
