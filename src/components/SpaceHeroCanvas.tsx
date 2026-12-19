import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import earthMapUrl from '../assets/images/earth_equirectangular_map_1797704224413.jpg';

interface SpaceHeroCanvasProps {
  routePath: string;
  isPaused: boolean;
  reducedMotion: boolean;
  activeProjectIndex?: number;
  primaryTagRef?: React.RefObject<HTMLButtonElement | null>;
  secondaryTagRef?: React.RefObject<HTMLButtonElement | null>;
}

function hash2D(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise2D(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2D(xi, yi);
  const b = hash2D(xi + 1, yi);
  const c = hash2D(xi, yi + 1);
  const d = hash2D(xi + 1, yi + 1);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

function fbm2D(x: number, y: number, octaves = 4): number {
  let value = 0;
  let amplitude = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amplitude * valueNoise2D(x * freq, y * freq);
    freq *= 2.02;
    amplitude *= 0.5;
  }
  return value;
}

function createBandedTexture(
  palette: [number, number, number][],
  bands: number,
  noiseSeed: number
) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(512, 256);

  for (let y = 0; y < 256; y++) {
    const v = y / 256;
    for (let x = 0; x < 512; x++) {
      const u = x / 512;
      const wave =
        fbm2D(Math.cos(u * Math.PI * 2) * 1.4 + noiseSeed, v * 4.5, 3) * 0.08;
      const t = (v + wave) * bands;
      const idxF = ((Math.sin(t * Math.PI) * 0.5 + 0.5) * (palette.length - 1));
      const i0 = Math.floor(idxF);
      const i1 = Math.min(palette.length - 1, i0 + 1);
      const frac = idxF - i0;
      const p = (y * 512 + x) * 4;
      img.data[p] = Math.round(THREE.MathUtils.lerp(palette[i0][0], palette[i1][0], frac));
      img.data[p + 1] = Math.round(THREE.MathUtils.lerp(palette[i0][1], palette[i1][1], frac));
      img.data[p + 2] = Math.round(THREE.MathUtils.lerp(palette[i0][2], palette[i1][2], frac));
      img.data[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function createRockyTexture(baseHex: number, variation: number, seed: number) {
  const base = new THREE.Color(baseHex);
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(256, 128);
  for (let y = 0; y < 128; y++) {
    const v = y / 128;
    const phi = v * Math.PI;
    const sp = Math.sin(phi);
    const cp = Math.cos(phi);
    for (let x = 0; x < 256; x++) {
      const a = (x / 256) * Math.PI * 2;
      const n = fbm2D(sp * Math.cos(a) * 2.5 + seed, cp * 2.5 + sp * Math.sin(a) * 2.1, 4);
      const mult = 1 - variation * 0.5 + n * variation;
      const p = (y * 256 + x) * 4;
      img.data[p] = Math.min(255, Math.round(base.r * 255 * mult));
      img.data[p + 1] = Math.min(255, Math.round(base.g * 255 * mult));
      img.data[p + 2] = Math.min(255, Math.round(base.b * 255 * mult));
      img.data[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function createSaturnRingTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 32;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0.0, 'rgba(205,190,158,0)');
  grad.addColorStop(0.2, 'rgba(225,210,178,0.48)');
  grad.addColorStop(0.45, 'rgba(238,224,196,0.7)');
  grad.addColorStop(0.56, 'rgba(65,58,48,0.14)'); // Cassini division
  grad.addColorStop(0.68, 'rgba(210,198,172,0.52)');
  grad.addColorStop(0.9, 'rgba(182,192,206,0.22)');
  grad.addColorStop(1.0, 'rgba(205,190,158,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 32);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const SpaceHeroCanvas: React.FC<SpaceHeroCanvasProps> = ({
  routePath,
  isPaused,
  reducedMotion,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(isPaused);
  const reducedMotionRef = useRef(reducedMotion);
  const routeRef = useRef(routePath);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    routeRef.current = routePath;
  }, [routePath]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x03050a);
    scene.fog = new THREE.FogExp2(0x03050a, 0.0085);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 240);
    camera.position.set(0, 1.95, 11.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const pixelRatio = renderer.getPixelRatio();
    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    // Gentle ambient fill so night hemispheres stay subtly visible against space
    const ambientLight = new THREE.AmbientLight(0x2d3b54, 0.72);
    scene.add(ambientLight);

    // =========================================================================
    // 1. DEEP-SPACE TWINKLING STARFIELD
    // =========================================================================
    const starCount = isSoftwareGl ? 1100 : 1900;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    const starPhases = new Float32Array(starCount);
    const starSpeeds = new Float32Array(starCount);

    const starPalette = [
      new THREE.Color(0xf8fbff),
      new THREE.Color(0xc7e8dc),
      new THREE.Color(0x93c5fd),
      new THREE.Color(0xffe6bf),
      new THREE.Color(0xdbe6fa),
    ];

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      starPositions[i3] = (hash2D(i, 1.3) - 0.5) * 56;
      starPositions[i3 + 1] = (hash2D(i, 2.7) - 0.5) * 40;
      starPositions[i3 + 2] = -8 - hash2D(i, 4.1) * 58;

      const c = starPalette[i % starPalette.length];
      starColors[i3] = c.r;
      starColors[i3 + 1] = c.g;
      starColors[i3 + 2] = c.b;

      const isBeacon = hash2D(i, 9.2) > 0.88;
      starSizes[i] = isBeacon
        ? 12 + hash2D(i, 6.4) * 14
        : 3.8 + hash2D(i, 5.8) * 6.4;
      starPhases[i] = hash2D(i, 7.1) * Math.PI * 2;
      starSpeeds[i] = 0.65 + hash2D(i, 8.3) * 1.9;
    }

    const starFieldGeo = new THREE.BufferGeometry();
    starFieldGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starFieldGeo.setAttribute('aColor', new THREE.BufferAttribute(starColors, 3));
    starFieldGeo.setAttribute('aSize', new THREE.BufferAttribute(starSizes, 1));
    starFieldGeo.setAttribute('aPhase', new THREE.BufferAttribute(starPhases, 1));
    starFieldGeo.setAttribute('aSpeed', new THREE.BufferAttribute(starSpeeds, 1));

    const starFieldMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uScrollY: { value: 0 },
      },
      vertexShader: `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aPhase;
        attribute float aSpeed;
        uniform float uTime;
        uniform float uPixelRatio;
        uniform float uScrollY;
        varying vec3 vColor;
        varying float vTwinkle;
        varying float vIsBeacon;

        void main() {
          vColor = aColor;
          vTwinkle = 0.62 + 0.38 * sin(uTime * aSpeed + aPhase);
          vIsBeacon = step(12.0, aSize);

          vec3 pos = position;
          float depthFactor = clamp((-pos.z) / 60.0, 0.15, 1.0);
          pos.y += uScrollY * (0.2 * (1.0 - depthFactor * 0.55));
          pos.y = mod(pos.y + 20.0, 40.0) - 20.0;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * uPixelRatio * (20.0 / -mvPosition.z) * (0.85 + 0.2 * vTwinkle);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vTwinkle;
        varying float vIsBeacon;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float dist = length(uv);
          if (dist > 0.5) discard;

          float core = smoothstep(0.14, 0.0, dist);
          float halo = exp(-dist * dist * 16.0) * 0.85;
          float spikeX = exp(-abs(uv.y) * 28.0) * exp(-abs(uv.x) * 6.8);
          float spikeY = exp(-abs(uv.x) * 28.0) * exp(-abs(uv.y) * 6.8);
          float flare = (spikeX + spikeY) * 0.45 * vIsBeacon;

          float alpha = (core + halo + flare) * vTwinkle;
          vec3 col = mix(vColor, vec3(1.0), core * 0.72);
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    scene.add(new THREE.Points(starFieldGeo, starFieldMat));

    // =========================================================================
    // 2. SOFT NEBULA CLOUDS & DISTANT MILKY WAY DUST BAND
    // =========================================================================
    const nebulaCount = 48;
    const nebPos = new Float32Array(nebulaCount * 3);
    const nebCol = new Float32Array(nebulaCount * 3);
    const nebSize = new Float32Array(nebulaCount);
    const nebPalette = [
      new THREE.Color(0x16385e),
      new THREE.Color(0x193f3b),
      new THREE.Color(0x1f2547),
      new THREE.Color(0x2a1f3d),
    ];

    for (let i = 0; i < nebulaCount; i++) {
      if (i < 24) {
        const t = (hash2D(i, 12.1) - 0.5) * 44;
        const spread = (hash2D(i, 14.3) - 0.5) * 8.0;
        nebPos[i * 3] = t;
        nebPos[i * 3 + 1] = t * 0.34 + spread;
      } else {
        nebPos[i * 3] = (hash2D(i, 12.1) - 0.5) * 42;
        nebPos[i * 3 + 1] = (hash2D(i, 14.3) - 0.5) * 26;
      }
      nebPos[i * 3 + 2] = -22 - hash2D(i, 16.7) * 24;
      const nc = nebPalette[i % nebPalette.length];
      nebCol[i * 3] = nc.r;
      nebCol[i * 3 + 1] = nc.g;
      nebCol[i * 3 + 2] = nc.b;
      nebSize[i] = 160 + hash2D(i, 18.9) * 190;
    }

    const nebulaGeo = new THREE.BufferGeometry();
    nebulaGeo.setAttribute('position', new THREE.BufferAttribute(nebPos, 3));
    nebulaGeo.setAttribute('aColor', new THREE.BufferAttribute(nebCol, 3));
    nebulaGeo.setAttribute('aSize', new THREE.BufferAttribute(nebSize, 1));

    const nebulaMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
      },
      vertexShader: `
        attribute vec3 aColor;
        attribute float aSize;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        void main() {
          vColor = aColor;
          vec3 pos = position;
          pos.x += sin(uTime * 0.04 + position.y) * 0.35;
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * uPixelRatio * (22.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;
          float soft = exp(-d * d * 8.6) * 0.14;
          gl_FragColor = vec4(vColor, soft);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    scene.add(new THREE.Points(nebulaGeo, nebulaMat));

    const dustCount = isSoftwareGl ? 450 : 800;
    const dustPos = new Float32Array(dustCount * 3);
    const dustCol = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const t = (hash2D(i, 41.2) - 0.5) * 56;
      const bandOffset = (hash2D(i, 42.9) + hash2D(i, 43.7) - 1.0) * 6.8;
      dustPos[i * 3] = t;
      dustPos[i * 3 + 1] = t * 0.34 + bandOffset;
      dustPos[i * 3 + 2] = -30 - hash2D(i, 45.1) * 28;
      const tint = i % 3 === 0 ? 0xaad4ff : i % 3 === 1 ? 0xd8e0ff : 0xffe4b8;
      const dc = new THREE.Color(tint);
      dustCol[i * 3] = dc.r;
      dustCol[i * 3 + 1] = dc.g;
      dustCol[i * 3 + 2] = dc.b;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    scene.add(new THREE.Points(dustGeo, dustMat));

    // =========================================================================
    // 3. SUN-CENTERED 3D SOLAR SYSTEM
    // =========================================================================
    const solarGroup = new THREE.Group();
    const getHomeSolarTarget = (w: number) => {
      if (w >= 1200) return { x: 2.85, y: 0.08, z: 0.0, scale: 1.24 };
      if (w >= 960) return { x: 2.25, y: 0.12, z: -0.5, scale: 1.04 };
      if (w >= 768) return { x: 1.25, y: 0.35, z: -1.8, scale: 0.9 };
      return { x: 0.15, y: 0.55, z: -2.9, scale: 0.76 };
    };
    const initTarget = getHomeSolarTarget(width);
    solarGroup.position.set(initTarget.x, initTarget.y, initTarget.z);
    solarGroup.scale.setScalar(initTarget.scale);
    scene.add(solarGroup);

    // Subtle orbital tilt so rings and all 8 planets sweep dramatically in 3D perspective
    const eclipticPlane = new THREE.Group();
    eclipticPlane.rotation.x = THREE.MathUtils.degToRad(72);
    eclipticPlane.rotation.y = THREE.MathUtils.degToRad(-18);
    solarGroup.add(eclipticPlane);

    // Real golden sunlight emanating outward from the Sun in the middle
    const sunPointLight = new THREE.PointLight(0xffe6ba, 42, 34, 1.1);
    sunPointLight.position.set(0, 0, 0);
    solarGroup.add(sunPointLight);

    // --- Blazing Animated 3D Sun in the Center ---
    const sunRadius = 1.42;
    const sunGeo = new THREE.SphereGeometry(sunRadius, 64, 64);
    const sunMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec3 vNormalPos;
        varying vec3 vNormalWorld;
        varying vec3 vWorldPos;
        void main() {
          vNormalPos = normalize(position);
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vNormalWorld = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vNormalPos;
        varying vec3 vNormalWorld;
        varying vec3 vWorldPos;

        float hash(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        float noise(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
            f.z
          );
        }

        float fbm(vec3 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p *= 2.1;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          float n1 = fbm(vNormalPos * 3.8 + vec3(uTime * 0.08, -uTime * 0.05, uTime * 0.06));
          float n2 = fbm(vNormalPos * 8.2 - vec3(uTime * 0.12, uTime * 0.09, -uTime * 0.04));
          float plasma = clamp(n1 * 0.65 + n2 * 0.5, 0.0, 1.0);

          vec3 deepOrange = vec3(0.92, 0.3, 0.04);
          vec3 solarGold = vec3(1.0, 0.68, 0.16);
          vec3 whiteCore = vec3(1.0, 0.96, 0.82);

          vec3 col = mix(deepOrange, solarGold, smoothstep(0.22, 0.65, plasma));
          col = mix(col, whiteCore, smoothstep(0.68, 0.96, plasma));

          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - max(0.0, dot(vNormalWorld, viewDir)), 2.2);
          col = mix(col, vec3(1.0, 0.52, 0.12), fresnel * 0.55);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    solarGroup.add(sunMesh);

    // Radiant Multi-Layered Solar Corona Glow Sprite
    const coronaCanvas = document.createElement('canvas');
    coronaCanvas.width = 256;
    coronaCanvas.height = 256;
    const cCtx = coronaCanvas.getContext('2d')!;
    const cGrad = cCtx.createRadialGradient(128, 128, 16, 128, 128, 128);
    cGrad.addColorStop(0.0, 'rgba(255, 248, 214, 0.95)');
    cGrad.addColorStop(0.24, 'rgba(255, 196, 88, 0.62)');
    cGrad.addColorStop(0.5, 'rgba(255, 126, 36, 0.22)');
    cGrad.addColorStop(0.78, 'rgba(220, 74, 18, 0.06)');
    cGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    cCtx.fillStyle = cGrad;
    cCtx.fillRect(0, 0, 256, 256);
    const coronaTex = new THREE.CanvasTexture(coronaCanvas);
    coronaTex.colorSpace = THREE.SRGBColorSpace;
    const coronaMat = new THREE.SpriteMaterial({
      map: coronaTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coronaSprite = new THREE.Sprite(coronaMat);
    coronaSprite.scale.set(6.8, 6.8, 1);
    solarGroup.add(coronaSprite);

    // Textures for all 8 orbiting planets
    const textureLoader = new THREE.TextureLoader();
    const earthTex = textureLoader.load(earthMapUrl);
    earthTex.colorSpace = THREE.SRGBColorSpace;
    earthTex.wrapS = THREE.RepeatWrapping;
    earthTex.anisotropy = maxAnisotropy;

    const mercuryTex = createRockyTexture(0x9a9590, 0.42, 4.1);
    const venusTex = createBandedTexture(
      [
        [196, 152, 92],
        [232, 198, 138],
        [182, 134, 78],
      ],
      3,
      8.2
    );
    const marsTex = createRockyTexture(0xc76340, 0.44, 14.5);
    const jupiterTex = createBandedTexture(
      [
        [168, 122, 88],
        [224, 206, 178],
        [196, 134, 86],
        [214, 188, 154],
        [152, 108, 78],
      ],
      6,
      21.3
    );
    const saturnTex = createBandedTexture(
      [
        [184, 162, 118],
        [228, 212, 174],
        [198, 178, 136],
        [218, 202, 162],
      ],
      4,
      30.7
    );
    const saturnRingTex = createSaturnRingTexture();
    const uranusTex = createBandedTexture(
      [
        [134, 206, 216],
        [166, 224, 232],
        [118, 188, 202],
      ],
      2,
      40.1
    );
    const neptuneTex = createBandedTexture(
      [
        [44, 82, 184],
        [72, 126, 226],
        [36, 68, 158],
      ],
      3,
      49.9
    );
    const moonTex = createRockyTexture(0xb7bcc4, 0.38, 61.2);

    interface OrbitingPlanet {
      pivot: THREE.Group;
      mesh: THREE.Mesh;
      orbitRadius: number;
      speed: number;
      angle: number;
      spinSpeed: number;
      moonPivot?: THREE.Group;
      moonMesh?: THREE.Mesh;
    }

    const orbitLines: THREE.Line[] = [];
    const planets: OrbitingPlanet[] = [];
    const disposableMats: THREE.Material[] = [];
    const disposableGeos: THREE.BufferGeometry[] = [];

    const addOrbitTrack = (radius: number, opacity: number) => {
      const pts: THREE.Vector3[] = [];
      const segs = 128;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: 0xb6cee8,
        transparent: true,
        opacity,
      });
      const line = new THREE.Line(geo, mat);
      eclipticPlane.add(line);
      orbitLines.push(line);
      disposableGeos.push(geo);
      disposableMats.push(mat);
    };

    const planetSpecs = [
      {
        radius: 0.17,
        orbit: 2.05,
        speed: 0.42,
        angle: 0.9,
        spin: 0.25,
        tex: mercuryTex,
        trackOpacity: 0.24,
      },
      {
        radius: 0.25,
        orbit: 2.7,
        speed: 0.3,
        angle: 2.8,
        spin: 0.18,
        tex: venusTex,
        trackOpacity: 0.23,
      },
      {
        radius: 0.31,
        orbit: 3.45,
        speed: 0.22,
        angle: -0.65,
        spin: 0.55,
        tex: earthTex,
        hasMoon: true,
        trackOpacity: 0.28,
      },
      {
        radius: 0.22,
        orbit: 4.18,
        speed: 0.17,
        angle: 1.95,
        spin: 0.48,
        tex: marsTex,
        trackOpacity: 0.21,
      },
      {
        radius: 0.54,
        orbit: 5.25,
        speed: 0.11,
        angle: 4.05,
        spin: 0.65,
        tex: jupiterTex,
        trackOpacity: 0.19,
      },
      {
        radius: 0.45,
        orbit: 6.48,
        speed: 0.082,
        angle: 0.32,
        spin: 0.55,
        tex: saturnTex,
        hasSaturnRing: true,
        trackOpacity: 0.18,
      },
      {
        radius: 0.31,
        orbit: 7.52,
        speed: 0.06,
        angle: 2.45,
        spin: 0.42,
        tex: uranusTex,
        hasUranusRing: true,
        trackOpacity: 0.15,
      },
      {
        radius: 0.3,
        orbit: 8.42,
        speed: 0.046,
        angle: 5.15,
        spin: 0.4,
        tex: neptuneTex,
        trackOpacity: 0.14,
      },
    ];

    for (const spec of planetSpecs) {
      addOrbitTrack(spec.orbit, spec.trackOpacity);

      const pivot = new THREE.Group();
      pivot.position.set(
        Math.cos(spec.angle) * spec.orbit,
        Math.sin(spec.angle) * spec.orbit,
        0
      );
      eclipticPlane.add(pivot);

      const geo = new THREE.SphereGeometry(spec.radius, 36, 36);
      const mat = new THREE.MeshStandardMaterial({
        map: spec.tex,
        roughness: 0.78,
        metalness: 0.04,
      });
      const mesh = new THREE.Mesh(geo, mat);
      // Orient planet pole upright relative to ecliptic plane
      mesh.rotation.x = THREE.MathUtils.degToRad(-90);
      pivot.add(mesh);
      disposableGeos.push(geo);
      disposableMats.push(mat);

      let moonPivot: THREE.Group | undefined;
      let moonMesh: THREE.Mesh | undefined;

      if (spec.hasMoon) {
        moonPivot = new THREE.Group();
        pivot.add(moonPivot);
        const mGeo = new THREE.SphereGeometry(0.065, 20, 20);
        const mMat = new THREE.MeshStandardMaterial({
          map: moonTex,
          roughness: 0.9,
          metalness: 0.04,
        });
        moonMesh = new THREE.Mesh(mGeo, mMat);
        moonMesh.position.set(0.42, 0, 0);
        moonPivot.add(moonMesh);
        disposableGeos.push(mGeo);
        disposableMats.push(mMat);
      }

      if (spec.hasSaturnRing) {
        const rGeo = new THREE.RingGeometry(spec.radius * 1.38, spec.radius * 2.38, 64);
        const rMat = new THREE.MeshBasicMaterial({
          map: saturnRingTex,
          transparent: true,
          opacity: 0.88,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const ring = new THREE.Mesh(rGeo, rMat);
        ring.rotation.y = THREE.MathUtils.degToRad(18);
        ring.rotation.x = THREE.MathUtils.degToRad(16);
        pivot.add(ring);
        disposableGeos.push(rGeo);
        disposableMats.push(rMat);
      }

      if (spec.hasUranusRing) {
        const uGeo = new THREE.RingGeometry(spec.radius * 1.45, spec.radius * 1.72, 48);
        const uMat = new THREE.MeshBasicMaterial({
          color: 0xaedce6,
          transparent: true,
          opacity: 0.32,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const ring = new THREE.Mesh(uGeo, uMat);
        ring.rotation.y = THREE.MathUtils.degToRad(68);
        pivot.add(ring);
        disposableGeos.push(uGeo);
        disposableMats.push(uMat);
      }

      planets.push({
        pivot,
        mesh,
        orbitRadius: spec.orbit,
        speed: spec.speed,
        angle: spec.angle,
        spinSpeed: spec.spin,
        moonPivot,
        moonMesh,
      });
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let smoothScrollY = window.scrollY;

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotionRef.current) return;
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const pr = renderer.getPixelRatio();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      starFieldMat.uniforms.uPixelRatio.value = pr;
      nebulaMat.uniforms.uPixelRatio.value = pr;
    };
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const animateMotion = !pausedRef.current && !reducedMotionRef.current;
      if (animateMotion) {
        elapsed += dt;
        sunMesh.rotation.y += dt * 0.04;
        for (const p of planets) {
          p.angle += dt * p.speed;
          p.pivot.position.set(
            Math.cos(p.angle) * p.orbitRadius,
            Math.sin(p.angle) * p.orbitRadius,
            0
          );
          p.mesh.rotation.y += dt * p.spinSpeed;
          if (p.moonPivot) {
            p.moonPivot.rotation.z += dt * 1.1;
          }
        }
      }

      smoothScrollY = THREE.MathUtils.damp(smoothScrollY, window.scrollY, 8, dt);
      const vh = Math.max(1, window.innerHeight);
      const scrollUnits = smoothScrollY / vh;

      starFieldMat.uniforms.uTime.value = elapsed;
      starFieldMat.uniforms.uScrollY.value = scrollUnits * 4.5;
      nebulaMat.uniforms.uTime.value = elapsed;
      sunMat.uniforms.uTime.value = elapsed;

      const route = routeRef.current;
      const isHome = route === '/';
      const homeTarget = getHomeSolarTarget(window.innerWidth);

      let targetX = homeTarget.x;
      let targetY = homeTarget.y + scrollUnits * 6.5;
      let targetZ = homeTarget.z;
      let targetScale = homeTarget.scale;

      if (route === '/about') {
        targetX = 5.1;
        targetY = -0.3;
        targetZ = -3.8;
        targetScale = 0.8;
      } else if (route === '/education') {
        targetX = -5.4;
        targetY = -0.45;
        targetZ = -5.2;
        targetScale = 0.68;
      } else if (!isHome) {
        targetX = 7.2;
        targetY = 2.4;
        targetZ = -8.6;
        targetScale = 0.55;
      }

      solarGroup.position.x = THREE.MathUtils.damp(solarGroup.position.x, targetX, 4.5, dt);
      solarGroup.position.y = THREE.MathUtils.damp(solarGroup.position.y, targetY, 4.5, dt);
      solarGroup.position.z = THREE.MathUtils.damp(solarGroup.position.z, targetZ, 4.5, dt);
      const nextScale = THREE.MathUtils.damp(solarGroup.scale.x, targetScale, 4.5, dt);
      solarGroup.scale.setScalar(nextScale);

      // Gentle breathing corona shimmer
      const coronaPulse = 6.7 + Math.sin(elapsed * 0.9) * 0.22;
      coronaSprite.scale.set(coronaPulse, coronaPulse, 1);

      currentMouseX = THREE.MathUtils.damp(currentMouseX, targetMouseX, 4.5, dt);
      currentMouseY = THREE.MathUtils.damp(currentMouseY, targetMouseY, 4.5, dt);
      if (!reducedMotionRef.current) {
        camera.position.x = currentMouseX * 0.4;
        camera.position.y = 1.95 - currentMouseY * 0.25;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      starFieldGeo.dispose();
      starFieldMat.dispose();
      nebulaGeo.dispose();
      nebulaMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      sunGeo.dispose();
      sunMat.dispose();
      coronaTex.dispose();
      coronaMat.dispose();
      earthTex.dispose();
      mercuryTex.dispose();
      venusTex.dispose();
      marsTex.dispose();
      jupiterTex.dispose();
      saturnTex.dispose();
      saturnRingTex.dispose();
      uranusTex.dispose();
      neptuneTex.dispose();
      moonTex.dispose();
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-0 pointer-events-none select-none"
    />
  );
};
