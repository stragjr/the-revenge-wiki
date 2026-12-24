import {useEffect, useRef, useState, type ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import type {SkinViewer} from 'skinview3d';
import type {MemberSkin} from '@site/src/data/skins';
import {placeholderSkin} from './placeholderSkin';
import styles from './MinecraftSkinViewer.module.css';

type Animation = 'idle' | 'walking';
type State = 'loading' | 'ready' | 'skin-error' | 'no-webgl';
type Lib = typeof import('skinview3d');

const MIN_DISTANCE = 30;
const MAX_DISTANCE = 100;

function makeAnimation(lib: Lib, kind: Animation, paused: boolean) {
  const animation = kind === 'walking' ? new lib.WalkingAnimation() : new lib.IdleAnimation();
  animation.speed = kind === 'walking' ? 0.6 : 1;
  animation.paused = paused;
  return animation;
}

export default function MinecraftSkinViewer({username, skin}: {
  username: string;
  skin?: MemberSkin;
}): ReactNode {
  const stage = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<SkinViewer | null>(null);
  const libRef = useRef<Lib | null>(null);
  const [state, setState] = useState<State>('loading');
  const [animation, setAnimation] = useState<Animation>('idle');
  const [paused, setPaused] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const hasSkin = Boolean(skin?.skinUrl);
  const url = useBaseUrl(skin?.skinUrl ?? '');
  const model = skin?.model ?? 'auto-detect';

  // Browser-only setup. The library is imported here so server rendering never touches it.
  useEffect(() => {
    const host = stage.current!;
    let cancelled = false;
    let cleanup = () => {};
    setState('loading');

    (async () => {
      const lib = await import('skinview3d');
      if (cancelled) return;
      libRef.current = lib;

      const canvas = document.createElement('canvas');
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label',
        hasSkin ? `3D Minecraft model of ${username}` : `3D placeholder model for ${username}; skin not supplied`);
      host.appendChild(canvas);

      let viewer: SkinViewer;
      try {
        viewer = new lib.SkinViewer({
          canvas,
          width: host.clientWidth,
          height: host.clientHeight,
          pixelRatio: Math.min(window.devicePixelRatio, 2),
          zoom: 0.8,
        });
      } catch {
        canvas.remove();
        setState('no-webgl');
        return;
      }
      viewerRef.current = viewer;
      viewer.controls.minDistance = MIN_DISTANCE;
      viewer.controls.maxDistance = MAX_DISTANCE;
      // Let a vertical swipe scroll the page; a horizontal swipe turns the model.
      canvas.style.touchAction = 'pan-y';

      // Plain mouse wheel scrolls the page; Ctrl + wheel (or a trackpad pinch) zooms.
      const onWheel = (e: WheelEvent) => { if (!e.ctrlKey) e.stopPropagation(); };
      host.addEventListener('wheel', onWheel, {capture: true});

      const resize = new ResizeObserver(() => viewer.setSize(host.clientWidth, host.clientHeight));
      resize.observe(host);
      // Stop rendering while the viewer is scrolled out of sight.
      const visibility = new IntersectionObserver(([entry]) => { viewer.renderPaused = !entry.isIntersecting; });
      visibility.observe(host);

      cleanup = () => {
        resize.disconnect();
        visibility.disconnect();
        host.removeEventListener('wheel', onWheel, {capture: true});
        viewer.dispose();
        viewer.composer.dispose();
        viewer.renderer.forceContextLoss(); // browsers allow only a few WebGL contexts
        canvas.remove();
        viewerRef.current = null;
      };

      let next: State = 'ready';
      if (hasSkin) {
        try {
          await viewer.loadSkin(url, {model});
        } catch {
          next = 'skin-error';
        }
      }
      if (cancelled) return;
      if (!hasSkin || next === 'skin-error') viewer.loadSkin(placeholderSkin(), {model: 'default'});
      setState(next);
    })().catch(() => { if (!cancelled) setState('no-webgl'); });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [url, hasSkin, model, username, attempt]);

  // Respect the reduced-motion setting: start with the animation paused.
  useEffect(() => {
    setPaused(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (viewerRef.current && libRef.current) {
      viewerRef.current.animation = makeAnimation(libRef.current, animation, paused);
    }
  }, [animation, paused, state]);

  // Camera controls as buttons, so they work from a keyboard.
  const withViewer = (action: (viewer: SkinViewer) => void) => () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    action(viewer);
    viewer.controls.update();
  };
  const rotate = (angle: number) => withViewer(({camera}) => {
    const {x, z} = camera.position;
    camera.position.x = x * Math.cos(angle) + z * Math.sin(angle);
    camera.position.z = z * Math.cos(angle) - x * Math.sin(angle);
  });
  const zoom = (factor: number) => withViewer(({camera}) => {
    const distance = camera.position.length();
    camera.position.setLength(Math.min(MAX_DISTANCE, Math.max(MIN_DISTANCE, distance * factor)));
  });
  const reset = withViewer((viewer) => {
    viewer.controls.target.set(0, 0, 0);
    viewer.resetCameraPose();
  });

  const disabled = state === 'loading' || state === 'no-webgl';

  return (
    <figure className={styles.viewer}>
      <div ref={stage} className={styles.stage}>
        {state === 'loading' && <p className={styles.overlay} role="status">Loading 3D model…</p>}
        {state === 'no-webgl' && (
          <p className={styles.overlay} role="alert">The 3D viewer could not start in this browser.</p>
        )}
      </div>
      {!hasSkin && state === 'ready' && <p className={styles.notice}>Placeholder model: skin not yet supplied</p>}
      {state === 'skin-error' && (
        <p className={styles.error} role="alert">
          This skin could not be loaded, so a placeholder is shown.{' '}
          <button type="button" onClick={() => setAttempt((n) => n + 1)}>Try again</button>
        </p>
      )}
      <div className={styles.controls} role="group" aria-label="Animation">
        {(['idle', 'walking'] as const).map((kind) => (
          <button key={kind} type="button" disabled={disabled} aria-pressed={animation === kind && !paused}
            onClick={() => { setAnimation(kind); setPaused(false); }}>
            {kind === 'idle' ? 'Idle' : 'Walking'}
          </button>
        ))}
        <button type="button" disabled={disabled} aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          Pause
        </button>
      </div>
      <div className={styles.controls} role="group" aria-label="Camera">
        <button type="button" disabled={disabled} onClick={rotate(-Math.PI / 8)} aria-label="Rotate left">⟲</button>
        <button type="button" disabled={disabled} onClick={rotate(Math.PI / 8)} aria-label="Rotate right">⟳</button>
        <button type="button" disabled={disabled} onClick={zoom(0.85)} aria-label="Zoom in">+</button>
        <button type="button" disabled={disabled} onClick={zoom(1 / 0.85)} aria-label="Zoom out">−</button>
        <button type="button" disabled={disabled} onClick={reset}>Reset camera</button>
      </div>
      <figcaption className={styles.hint}>Drag or swipe sideways to rotate. Pinch or Ctrl + scroll to zoom.</figcaption>
    </figure>
  );
}
