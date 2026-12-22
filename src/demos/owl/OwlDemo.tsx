// =====================================================================
// three.js DEMO: the 3D owl.
// - while waiting (Idle) its head and eyes follow the cursor (owlLook.ts)
// - click: it flaps its wings (Flap) and goes back to waiting. On touch screens only a tap on the owl
//   does it: a tap around it only moves its gaze
// - dragging turns it 360°; left alone, it slowly returns to face forward
// - transparent background: it sits on the theme color; lights change with the theme
// - it renders only when visible (off screen or hidden tab: paused)
// - "reduce motion": no idle animation, only the gaze remains
// Model: public/models/owl.glb, optimized by scripts/optimize-owl.mjs.
// =====================================================================
import { useEffect, useRef, useState } from 'react';
import {
  AmbientLight,
  AnimationMixer,
  Clock,
  DirectionalLight,
  Group,
  MathUtils,
  HemisphereLight,
  LoopRepeat,
  PerspectiveCamera,
  Scene,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
  type AnimationAction,
  type Mesh,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { OwlLook, pointerTarget } from './owlLook';
import styles from './OwlDemo.module.css';

const MODEL_URL = '/models/owl.glb';
const TOUCH_GAZE_MS = 2500; // how long it keeps looking where the finger was
const OWL_HALF = { width: 0.13, height: 0.18 }; // half the size of the owl, wings closed (m)
const LOOK_AT_Y = 0.17; // half the height of the owl (the model is ~0.35 tall)

// Lights per theme: the dark background needs a light from behind, to separate the blue-gray body from it
const LIGHTS = {
  dark: { hemi: 1.5, key: 2.2, rim: 2.4, ambient: 0.2 },
  light: { hemi: 1.6, key: 2.2, rim: 0.6, ambient: 0 },
};

export default function OwlDemo() {
  const boxRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<() => void>(() => {});
  const [touch] = useState(() => window.matchMedia('(hover: none)').matches);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error' | 'unsupported'>('loading');

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    let disposed = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---- Renderer, scene, camera ------------------------------------------
    // Without WebGL (old browsers, graphics disabled) the renderer cannot be created:
    // a message replaces the owl, without breaking the rest of the page
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setStatus('unsupported');
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    box.appendChild(renderer.domElement);

    const scene = new Scene();
    // Pivot for the 360° rotation: the owl sits inside, dragging turns the pivot
    const pivot = new Group();
    scene.add(pivot);
    const camera = new PerspectiveCamera(30, 1, 0.05, 20);

    const hemi = new HemisphereLight(0xffffff, 0x8890a0);
    const key = new DirectionalLight(0xffffff);
    key.position.set(1, 2, 2);
    const rim = new DirectionalLight(0xcfe0ff);
    rim.position.set(-1.5, 1.2, -2);
    const ambient = new AmbientLight(0xffffff);
    scene.add(hemi, key, rim, ambient);

    // Light intensity based on the active theme (observes the data-theme attribute)
    const applyTheme = () => {
      const l = document.documentElement.dataset.theme === 'light' ? LIGHTS.light : LIGHTS.dark;
      hemi.intensity = l.hemi;
      key.intensity = l.key;
      rim.intensity = l.rim;
      ambient.intensity = l.ambient;
      requestRender();
    };
    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // Framing: the whole owl, with some air around it, whatever the shape of the box
    const resize = () => {
      const { width, height } = box.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const fitHeight = 0.48; // framed height (m)
      const fitWidth = 0.42;
      const tan = Math.tan((camera.fov * Math.PI) / 360);
      const z = Math.max(fitHeight / 2 / tan, fitWidth / 2 / (tan * camera.aspect));
      camera.position.set(0, LOOK_AT_Y + z * 0.08, z);
      camera.lookAt(0, LOOK_AT_Y, 0);
      camera.updateProjectionMatrix();
      requestRender();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(box);

    // ---- Cursor: coordinates relative to the box (outside it too, the owl keeps looking) ----
    const ndc = new Vector2();
    let hasPointer = false;
    let gazeTimer = 0;
    const onMove = (e: PointerEvent) => {
      window.clearTimeout(gazeTimer);
      const r = box.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      hasPointer = true;
      requestRender();
    };
    const lookAhead = () => {
      hasPointer = false;
      requestRender();
    };
    // A finger "leaves" as soon as it is lifted: the gaze stays there for a moment
    const onLeave = (e: PointerEvent) => {
      window.clearTimeout(gazeTimer);
      if (e.pointerType === 'mouse') lookAhead();
      else gazeTimer = window.setTimeout(lookAhead, TOUCH_GAZE_MS);
    };
    // Is the pointer on the owl, or on the empty space around it?
    // An ellipse as large as the owl is enough: testing the real mesh froze the page on the first tap
    const isOnOwl = () => {
      const halfHeight = camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
      return Math.hypot((ndc.x * halfHeight * camera.aspect) / OWL_HALF.width, (ndc.y * halfHeight) / OWL_HALF.height) < 1;
    };
    // ---- 360° rotation by dragging (mouse or finger) ---------------------------------
    // Minimum movement to tell a drag from a click (a click flaps the wings)
    const DRAG_PX = 6;
    let drag: { id: number; x: number; startX: number; moved: boolean } | null = null;
    let spin = 0; // target rotation (radians)
    let velocity = 0; // inertia after release
    let lastDrag = -Infinity;
    const onDown = (e: PointerEvent) => {
      drag = { id: e.pointerId, x: e.clientX, startX: e.clientX, moved: false };
    };
    const onDrag = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      drag.x = e.clientX;
      if (!drag.moved && Math.abs(e.clientX - drag.startX) > DRAG_PX) {
        drag.moved = true;
        box.setPointerCapture(e.pointerId);
      }
      if (drag.moved) {
        const delta = (dx / box.clientWidth) * Math.PI * 2; // the full width = one turn
        spin += delta;
        velocity = delta;
        lastDrag = performance.now();
        requestRender();
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      // No dragging: it is a click. A finger has no hover, so a tap around the owl is a request to look there
      if (!drag.moved && (e.pointerType === 'mouse' || isOnOwl())) flapRef.current();
      drag = null;
    };
    box.addEventListener('pointerdown', onDown);
    box.addEventListener('pointermove', onDrag);
    box.addEventListener('pointerup', onUp);
    box.addEventListener('pointercancel', () => (drag = null));
    // Keyboard (box with focus): arrows to turn it, Enter or space for the wings
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        spin += (e.key === 'ArrowLeft' ? -1 : 1) * (Math.PI / 8);
        lastDrag = performance.now();
        requestRender();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flapRef.current();
      }
    };
    box.addEventListener('keydown', onKey);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    // ---- Model and animations ---------------------------------------------------
    let mixer: AnimationMixer | null = null;
    let look: OwlLook | null = null;
    let idle: AnimationAction | null = null;
    let flap: AnimationAction | null = null;

    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    loader
      .loadAsync(MODEL_URL)
      .then((gltf) => {
        if (disposed) return;
        const root = gltf.scene;
        pivot.add(root);
        mixer = new AnimationMixer(root);
        const clip = (name: string) => gltf.animations.find((c) => c.name === name);
        const idleClip = clip('Idle');
        const flapClip = clip('Flap');
        if (idleClip) {
          idle = mixer.clipAction(idleClip).play();
          if (reduced) idle.paused = true; // still pose
        }
        if (flapClip) {
          flap = mixer.clipAction(flapClip);
          flap.setLoop(LoopRepeat, 2); // two flaps (the clip lasts ~1 s), then back to idle
          flap.clampWhenFinished = true;
          // when the flap is over, fade back to idle
          mixer.addEventListener('finished', (e) => {
            if (e.action === flap && idle) {
              idle.reset().play();
              if (reduced) idle.paused = true;
              flap.crossFadeTo(idle, 0.35, false);
            }
          });
        }
        look = new OwlLook(root);
        flapRef.current = () => {
          if (!flap || !idle || flap.isRunning()) return;
          flap.reset().play();
          idle.crossFadeTo(flap, 0.2, false);
          requestRender();
        };
        applyTheme();
        resize();
        setStatus('ready');
      })
      .catch(() => !disposed && setStatus('error'));

    // ---- Render loop: only when needed ------------------------------------------
    // Runs continuously while the owl is visible (idle animation, damped gaze).
    // Off screen or with the tab hidden it stops completely.
    const clock = new Clock(false);
    let visible = false;
    let running = false;
    const frame = () => {
      const dt = Math.min(clock.getDelta(), 0.1);
      // Rotation: inertia after release, then after 3 s of rest back to the nearest full turn
      if (!drag) {
        spin += velocity;
        velocity *= Math.exp(-6 * dt);
        if (performance.now() - lastDrag > 3000) {
          const home = Math.round(spin / (Math.PI * 2)) * Math.PI * 2;
          spin = MathUtils.damp(spin, home, reduced ? 20 : 2.5, dt);
        }
      }
      pivot.rotation.y = MathUtils.damp(pivot.rotation.y, spin, 12, dt);
      if (mixer && look) {
        mixer.update(dt);
        look.update(dt, hasPointer ? pointerTarget(camera, ndc, look.head) : null);
      }
      renderer.render(scene, camera);
    };
    const setRunning = (on: boolean) => {
      if (on === running) return;
      running = on;
      renderer.setAnimationLoop(on ? frame : null);
      if (on) clock.start(); // restarts from zero: no jump after a pause
    };
    function requestRender() {
      if (!running) renderer.render(scene, camera);
    }
    const update = () => setRunning(visible && !document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    io.observe(box);
    document.addEventListener('visibilitychange', update);

    // ---- Cleanup: graphics memory and listeners -------------------------------------
    return () => {
      disposed = true;
      setRunning(false);
      window.clearTimeout(gazeTimer);
      io.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', update);
      box.removeEventListener('pointerdown', onDown);
      box.removeEventListener('pointermove', onDrag);
      box.removeEventListener('pointerup', onUp);
      box.removeEventListener('keydown', onKey);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      scene.traverse((obj) => {
        const mesh = obj as Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of materials) {
          for (const value of Object.values(m)) if (value && typeof value === 'object' && 'isTexture' in value) value.dispose();
          m.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className={styles.demo}>
      {/* 3D box: click, or tap on the owl = wing flap, drag = rotation.
          With focus: arrows to turn it, Enter for the wings. */}
      <div
        ref={boxRef}
        className={styles.stage}
        tabIndex={0}
        role="img"
        aria-label="Barbino, a 3D owl. Use the left and right arrow keys to turn it, Enter to make it flap."
      >
        {status !== 'ready' && (
          <p className={styles.status}>
            {status === 'loading' && 'Waking up Barbino…'}
            {status === 'error' && 'Barbino could not be loaded.'}
            {status === 'unsupported' && '3D graphics (WebGL) are not available in this browser.'}
          </p>
        )}
      </div>

      <div className={styles.text}>
        <p className={styles.kicker}>Real-time 3D with three.js</p>
        <h3 className={styles.title}>Say hi to Barbino</h3>
        {/* Different text for touch screens (no cursor: the owl looks where you tap) */}
        <p className={styles.lead}>
          {touch
            ? 'Tap around it and it looks that way. Tap it to make it flap, drag to turn it around.'
            : 'Move your cursor and it follows you with its head and eyes. Click it to make it flap, drag to turn it around.'}
        </p>
        <button type="button" className={styles.flap} onClick={() => flapRef.current()} disabled={status !== 'ready'}>
          Make it flap
        </button>

      </div>
    </div>
  );
}
