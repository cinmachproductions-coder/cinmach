import { useCallback, useEffect, useRef, useState } from "react";

// A short sprung contact followed by a quieter settling tap.
function makeTick(context: AudioContext) {
  const rate = context.sampleRate;
  const buffer = context.createBuffer(1, Math.ceil(rate * 0.032), rate);
  const samples = buffer.getChannelData(0);
  for (const [delay, level] of [[0, 0.128], [0.008, 0.044]]) {
    const start = Math.round(delay * rate);
    for (let i = start; i < samples.length; i++) {
      const t = (i - start) / rate;
      const body = Math.sin(2 * Math.PI * 680 * t) * Math.exp(-290 * t);
      const click = (Math.random() - 0.5) * Math.exp(-680 * t);
      samples[i] += level * (body + click) * Math.min(1, t * 500);
    }
  }
  return buffer;
}

export function useDialSound() {
  const audio = useRef<{ context: AudioContext; buffer: AudioBuffer } | null>(null);
  const muted = useRef(false);
  const lastTick = useRef(-Infinity);
  // Sound preference is independent of browser autoplay restrictions.
  const [enabled, setEnabled] = useState(true);

  const unlock = useCallback(() => {
    if (muted.current || !window.AudioContext || document.hidden) return;
    if (matchMedia("(prefers-reduced-motion:reduce),(forced-colors:active),(max-height:420px)").matches) return;
    try {
      if (!audio.current) {
        const context = new AudioContext();
        audio.current = { context, buffer: makeTick(context) };
      }
      const { context } = audio.current;
      if (context.state !== "running") void context.resume().catch(() => {});
    } catch {
      // Browsers without audio support can still use the visual dial.
      setEnabled(false);
    }
  }, []);

  useEffect(() => {
    unlock();
    const activate = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(".camera-dial")) return;
      if (audio.current?.context.state !== "running") unlock();
    };
    window.addEventListener("pointerdown", activate);
    window.addEventListener("keydown", activate);
    window.addEventListener("touchend", activate);
    return () => {
      window.removeEventListener("pointerdown", activate);
      window.removeEventListener("keydown", activate);
      window.removeEventListener("touchend", activate);
      if (audio.current) {
        void audio.current.context.close();
        audio.current = null;
      }
    };
  }, [unlock]);

  const tick = useCallback(() => {
    const sound = audio.current;
    if (!sound || muted.current || document.hidden || sound.context.state !== "running") return;
    const { context, buffer } = sound;
    if (context.currentTime - lastTick.current < 0.095) return;
    lastTick.current = context.currentTime;
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = 0.96 + Math.random() * 0.08;
    source.connect(context.destination);
    source.start();
  }, []);

  function toggle() {
    muted.current = enabled;
    setEnabled(!enabled);
    if (enabled) {
      void audio.current?.context.suspend().catch(() => {});
    } else {
      unlock();
      tick();
    }
  }

  return { enabled, toggle, tick };
}
