import { useEventListener } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useRef, useState } from 'react';
import { View } from 'react-native';

import type { ClipPlayerProps } from './ClipPlayer';

/**
 * Web build of `<ClipPlayer>`. Avoids react-native-webview (no web support): YouTube clips
 * use a plain embed iframe, HLS/MP4 clips use expo-video (web-supported). The web player is
 * Phase-2 polish — auto-advance is wired for stream clips; YouTube auto-advance is native-only.
 */
export function ClipPlayer({ clip, onProgress, onEnded }: ClipPlayerProps) {
  if (clip.source === 'youtube') {
    return (
      <View className="aspect-video w-full overflow-hidden rounded-card bg-black">
        <iframe
          title={clip.title}
          src={`https://www.youtube-nocookie.com/embed/${clip.videoRef}?rel=0`}
          style={{ width: '100%', height: '100%', border: 0 }}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </View>
    );
  }
  return <StreamClip clip={clip} onProgress={onProgress} onEnded={onEnded} />;
}

function StreamClip({ clip, onProgress, onEnded }: ClipPlayerProps) {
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
