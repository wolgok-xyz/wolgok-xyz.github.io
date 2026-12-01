'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Point clouds that slowly morph between a person, a robot arm and a room.
// Wide screens show one on each side of the hero text; narrow screens, where
// the points would sit behind the text, show none. Shapes fit a box about 1 wide and 1.5 tall.

type Vec3 = [number, number, number];
type Part = { weight: number; sample: () => Vec3 };

const HOLD_S = 5;
const MORPH_S = 3;
const TEXT_HALF_WIDTH = 350; // px kept clear around the centered hero text
const MIN_SIDE = 190; // px needed beside the text to show the side clouds

const rand = (a: number, b: number) => a + Math.random() * (b - a);

// Surface of a tapered limb from a (radius ra) to b (radius rb).
function limb(a: Vec3, b: Vec3, ra: number, rb: number): Part {
  const va = new THREE.Vector3(...a);
  const axis = new THREE.Vector3(...b).sub(va);
  const dir = axis.clone().normalize();
  const u = new THREE.Vector3(0, 0, 1).cross(dir);
  if (u.lengthSq() < 1e-4) u.set(1, 0, 0);
  u.normalize();
  const v = dir.clone().cross(u);
  return {
    weight: axis.length() * (ra + rb),
    sample: () => {
      const t = Math.random();
      const angle = rand(0, Math.PI * 2);
      const r = ra + (rb - ra) * t;
      const p = va.clone().addScaledVector(axis, t)
        .addScaledVector(u, Math.cos(angle) * r)
        .addScaledVector(v, Math.sin(angle) * r);
      return [p.x, p.y, p.z];
    },
  };
}

function ellipsoid(c: Vec3, r: Vec3): Part {
  return {
    weight: 2 * (r[0] * r[1] + r[1] * r[2] + r[0] * r[2]) / 1.5,
    sample: () => {
      const z = rand(-1, 1);
      const angle = rand(0, Math.PI * 2);
      const s = Math.sqrt(1 - z * z);
      return [c[0] + r[0] * s * Math.cos(angle), c[1] + r[1] * z, c[2] + r[2] * s * Math.sin(angle)];
    },
  };
}

function box(c: Vec3, size: Vec3): Part {
  const [w, h, d] = size;
  const faces = [w * h, w * d, h * d];
  const total = faces[0] + faces[1] + faces[2];
  return {
    weight: total / 2,
    sample: () => {
      const p: Vec3 = [rand(-w, w) / 2, rand(-h, h) / 2, rand(-d, d) / 2];
      const pick = Math.random() * total;
      const side = Math.random() < 0.5 ? -0.5 : 0.5;
      if (pick < faces[0]) p[2] = side * d;
      else if (pick < faces[0] + faces[1]) p[1] = side * h;
      else p[0] = side * w;
      return [c[0] + p[0], c[1] + p[1], c[2] + p[2]];
    },
  };
}

const person = (): Part[] => [
  ellipsoid([0, 0.6, 0], [0.095, 0.12, 0.105]),
  limb([0, 0.5, 0], [0, 0.42, 0], 0.045, 0.05),
  ellipsoid([0, 0.27, 0], [0.18, 0.18, 0.1]),
  ellipsoid([0, 0.02, 0], [0.135, 0.19, 0.09]),
  limb([0.17, 0.36, 0], [0.26, 0.1, 0], 0.052, 0.04),
  limb([0.26, 0.1, 0], [0.3, -0.14, 0.07], 0.04, 0.028),
  ellipsoid([0.305, -0.18, 0.08], [0.03, 0.05, 0.03]),
  limb([-0.17, 0.36, 0], [-0.26, 0.1, 0], 0.052, 0.04),
  limb([-0.26, 0.1, 0], [-0.3, -0.14, 0.07], 0.04, 0.028),
  ellipsoid([-0.305, -0.18, 0.08], [0.03, 0.05, 0.03]),
  limb([0.085, -0.1, 0], [0.11, -0.4, 0.02], 0.085, 0.056),
  limb([0.11, -0.4, 0.02], [0.12, -0.7, -0.02], 0.056, 0.035),
  ellipsoid([0.125, -0.72, 0.03], [0.04, 0.03, 0.09]),
  limb([-0.085, -0.1, 0], [-0.11, -0.4, 0.02], 0.085, 0.056),
  limb([-0.11, -0.4, 0.02], [-0.12, -0.7, -0.02], 0.056, 0.035),
  ellipsoid([-0.125, -0.72, 0.03], [0.04, 0.03, 0.09]),
];

const robotArm = (): Part[] => [
  limb([-0.15, -0.72, 0], [-0.15, -0.62, 0], 0.23, 0.2),
  limb([-0.15, -0.62, 0], [-0.15, -0.4, 0], 0.11, 0.1),
  ellipsoid([-0.15, -0.35, 0], [0.12, 0.12, 0.12]),
  limb([-0.15, -0.35, 0], [-0.28, 0.2, 0], 0.085, 0.07),
  ellipsoid([-0.28, 0.24, 0], [0.1, 0.1, 0.1]),
  limb([-0.28, 0.24, 0], [0.16, 0.5, 0], 0.07, 0.05),
  ellipsoid([0.19, 0.51, 0], [0.075, 0.075, 0.075]),
  limb([0.19, 0.51, 0], [0.3, 0.3, 0], 0.045, 0.04),
  box([0.315, 0.27, 0], [0.18, 0.05, 0.09]),
  box([0.245, 0.17, 0], [0.03, 0.17, 0.06]),
  box([0.385, 0.17, 0], [0.03, 0.17, 0.06]),
  box([0.315, 0.1, 0], [0.09, 0.09, 0.09]),
];

const room = (): Part[] => [
  thin(box([0, -0.45, 0], [0.9, 0.005, 0.9])),
  thin(box([0, 0, -0.45], [0.9, 0.9, 0.005])),
  thin(box([-0.45, 0, 0], [0.005, 0.9, 0.9])),
  // Edges where the walls and floor meet
  limb([-0.45, -0.45, -0.45], [0.45, -0.45, -0.45], 0.006, 0.006),
  limb([-0.45, -0.45, -0.45], [-0.45, -0.45, 0.45], 0.006, 0.006),
  limb([-0.45, -0.45, -0.45], [-0.45, 0.45, -0.45], 0.006, 0.006),
  box([0.12, -0.17, -0.18], [0.46, 0.03, 0.28]),
  ...([[-0.08, -0.06], [0.32, -0.06], [-0.08, -0.29], [0.32, -0.29]] as const).map(
    ([x, z]) => limb([x, -0.45, z], [x, -0.18, z], 0.014, 0.014)
  ),
  box([0.12, 0.0, -0.22], [0.26, 0.17, 0.02]),
  box([0.12, -0.28, 0.17], [0.2, 0.02, 0.2]),
  box([0.12, -0.15, 0.27], [0.2, 0.26, 0.02]),
  limb([0.12, -0.44, 0.17], [0.12, -0.29, 0.17], 0.025, 0.025),
  box([-0.36, -0.15, 0.2], [0.16, 0.6, 0.3]),
];

// Give a large surface fewer points so it doesn't drown out the furniture.
const thin = (part: Part): Part => ({ ...part, weight: part.weight * 0.3 });

const ROOM_SCALE = 0.78;

function sampleShape(parts: Part[], count: number, scale = 1) {
  const total = parts.reduce((sum, p) => sum + p.weight, 0);
  const points: Vec3[] = [];
  for (let i = 0; i < count; i++) {
    let pick = Math.random() * total;
    const part = parts.find((p) => (pick -= p.weight) <= 0) ?? parts[parts.length - 1];
    points.push(part.sample());
  }
  // Similar heights map onto each other, so morphs flow instead of scrambling.
  points.sort((a, b) => a[1] - b[1]);
  return Float32Array.from(points.flat(), (v) => v * scale);
}

const vertexShader = `
  attribute vec3 target;
  attribute float delay;
  uniform float progress;
  uniform float pointSize;
  varying vec3 vColor;
  void main() {
    float t = smoothstep(0.0, 1.0, clamp(progress * 1.5 - delay * 0.5, 0.0, 1.0));
    vec3 p = mix(position, target, t);
    p.xz += sin(t * 3.14159) * 0.08 * vec2(sin(delay * 40.0), cos(delay * 40.0));
    float h = clamp(p.y / 1.4 + 0.5, 0.0, 1.0);
    vec3 red = vec3(0.937, 0.267, 0.267);
    vec3 green = vec3(0.133, 0.773, 0.369);
    vec3 blue = vec3(0.231, 0.510, 0.965);
    vColor = mix(mix(blue, green, smoothstep(0.25, 0.45, h)), red, smoothstep(0.6, 0.8, h));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = pointSize;
  }
`;

const fragmentShader = `
  uniform float opacity;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vColor, opacity * smoothstep(0.5, 0.3, d));
  }
`;

// Soft round shadow of grey points under the feet. The room has its own floor,
// so the shadow fades out there. Indexed like the shapes in createCloud.
const SHADOW_X = [0, -0.15, -0.15];
const SHADOW_Y = [-0.755, -0.73, -0.73];
const SHADOW_RADIUS = [0.3, 0.36, 0.36];
const SHADOW_OPACITY = [0.8, 0.8, 0];

function createShadow() {
  const count = 1100;
  const data = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const radius = Math.random() ** 0.8; // denser toward the center
    const angle = rand(0, Math.PI * 2);
    data.set([Math.cos(angle) * radius, 0, Math.sin(angle) * radius], i * 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(data, 3));
  const material = new THREE.PointsMaterial({
    color: 0x64748b,
    size: 1.6,
    sizeAttenuation: false,
    transparent: true,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return {
    points,
    update(from: number, to: number, progress: number) {
      const t = THREE.MathUtils.smoothstep(progress, 0, 1);
      points.position.x = THREE.MathUtils.lerp(SHADOW_X[from], SHADOW_X[to], t);
      points.position.y = THREE.MathUtils.lerp(SHADOW_Y[from], SHADOW_Y[to], t);
      points.scale.setScalar(THREE.MathUtils.lerp(SHADOW_RADIUS[from], SHADOW_RADIUS[to], t));
      material.opacity = THREE.MathUtils.lerp(SHADOW_OPACITY[from], SHADOW_OPACITY[to], t);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}

function createCloud(count: number, firstShape: number) {
  const shapes = [
    sampleShape(person(), count),
    sampleShape(robotArm(), count),
    sampleShape(room(), count, ROOM_SCALE),
  ];
  const geometry = new THREE.BufferGeometry();
  const position = new THREE.BufferAttribute(shapes[firstShape].slice(), 3);
  const target = new THREE.BufferAttribute(shapes[(firstShape + 1) % shapes.length].slice(), 3);
  geometry.setAttribute('position', position);
  geometry.setAttribute('target', target);
  geometry.setAttribute('delay', new THREE.BufferAttribute(Float32Array.from({ length: count }, Math.random), 1));
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { progress: { value: 0 }, pointSize: { value: 2 }, opacity: { value: 0.8 } },
    transparent: true,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  const shadow = createShadow();
  points.add(shadow.points);

  let step = 0;
  return {
    points,
    material,
    update(time: number) {
      const cycle = HOLD_S + MORPH_S;
      const current = Math.floor(time / cycle);
      if (current !== step) {
        step = current;
        const from = (firstShape + step) % shapes.length;
        position.copyArray(shapes[from]);
        target.copyArray(shapes[(from + 1) % shapes.length]);
        position.needsUpdate = true;
        target.needsUpdate = true;
      }
      const progress = Math.max(0, (time % cycle) - HOLD_S) / MORPH_S;
      material.uniforms.progress.value = progress;
      const shape = (firstShape + step) % shapes.length;
      shadow.update(shape, (shape + 1) % shapes.length, progress);
      points.rotation.y = 0.5 + Math.sin(time * 0.25) * 0.45;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      shadow.dispose();
    },
  };
}

export default function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // No WebGL: the page simply has a plain background.
    }
    container.appendChild(renderer.domElement);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pixelRatio = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(pixelRatio);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.z = 10;

    const count = 4500;
    const left = createCloud(count, 0);
    const right = createCloud(count, 1);
    scene.add(left.points, right.points);
    const tilt = 0.12;
    left.points.rotation.x = right.points.rotation.x = tilt;

    let wide = false;
    const layout = () => {
      const { innerWidth: w, innerHeight: h } = window;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const unit = (2 * 10 * Math.tan((15 * Math.PI) / 180)) / h; // world units per px
      const side = w / 2 - TEXT_HALF_WIDTH;
      wide = side >= MIN_SIDE;
      const x = (w / 2 - side / 2) * unit;
      left.points.position.x = -x;
      right.points.position.x = x;
      for (const cloud of [left, right]) {
        cloud.points.scale.setScalar(Math.min(side * 0.9, h * 0.5, 440) * unit);
        cloud.material.uniforms.pointSize.value = 2.2 * pixelRatio;
      }
    };

    const start = performance.now();
    let frame = 0;
    const draw = () => {
      // Fade out as the hero scrolls away.
      const visible = wide ? Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.8)) : 0;
      container.style.opacity = String(visible);
      if (visible > 0) {
        const time = reducedMotion ? 0 : (performance.now() - start) / 1000;
        left.update(time);
        right.update(time);
        renderer.render(scene, camera);
      }
    };
    const animate = () => {
      draw();
      frame = requestAnimationFrame(animate);
    };

    const onResize = () => {
      layout();
      draw();
    };
    layout();
    if (reducedMotion) {
      draw();
      window.addEventListener('scroll', draw, { passive: true });
    } else {
      animate();
    }
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', draw);
      left.dispose();
      right.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 w-full h-full -z-10"
      aria-hidden="true"
    />
  );
}
