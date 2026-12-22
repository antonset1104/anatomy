/**
 * Generates 11 anatomical 3D GLB specimens in `public/models/` using Three.js
 * procedural geometry and GLTFExporter, then prints normalized hotspot
 * coordinates inside the `FIT_SIZE = 3.8` cube used by `AnatomyAssetManager`.
 *
 * Run: node scripts/generate-models.mjs
 */
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

if (!globalThis.FileReader) {
  globalThis.FileReader = class {
    constructor() {
      this.result = null;
      this.onloadend = null;
      this.onerror = null;
    }
    readAsArrayBuffer(blob) {
      blob
        .arrayBuffer()
        .then((buf) => {
          this.result = buf;
          this.onloadend?.();
        })
        .catch((err) => this.onerror?.(err));
    }
    readAsDataURL(blob) {
      blob
        .arrayBuffer()
        .then((buf) => {
          this.result = `data:${blob.type};base64,` + Buffer.from(buf).toString("base64");
          this.onloadend?.();
        })
        .catch((err) => this.onerror?.(err));
    }
  };
}

const FIT_SIZE = 3.8;
const OUT_DIR = path.resolve(process.cwd(), "public", "models");

// ------------------------------------------------------------------ helpers

function stdMat(color, roughness = 0.52, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness: 0,
    ...extra,
  });
}

function addPart(
  group,
  name,
  geometry,
  material,
  pos = [0, 0, 0],
  rot = [0, 0, 0],
  scale = [1, 1, 1],
) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.position.set(...pos);
  mesh.rotation.set(...rot);
  mesh.scale.set(...scale);
  group.add(mesh);
  return mesh;
}

function curve(points) {
  return new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
    false,
    "catmullrom",
    0.5,
  );
}

function taperedTube(c, opts) {
  const segs = opts.segments ?? 48;
  const rad = opts.radial ?? 14;
  const closed = opts.closed ?? false;
  const frames = c.computeFrenetFrames(segs, closed);

  const positions = [];
  const uvs = [];
  const indices = [];
  const P = new THREE.Vector3();

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const r = Math.max(0.002, opts.radius(t));
    const fl = opts.flatten ? opts.flatten(t) : 1;
    c.getPointAt(Math.min(t, 1), P);
    const N = frames.normals[Math.min(i, frames.normals.length - 1)];
    const B = frames.binormals[Math.min(i, frames.binormals.length - 1)];

    for (let j = 0; j <= rad; j++) {
      const v = (j / rad) * Math.PI * 2;
      const cx = Math.cos(v) * r;
      const cy = Math.sin(v) * r * fl;
      positions.push(P.x + N.x * cx + B.x * cy, P.y + N.y * cx + B.y * cy, P.z + N.z * cx + B.z * cy);
      uvs.push(t, j / rad);
    }
  }

  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < rad; j++) {
      const a = i * (rad + 1) + j;
      const b = (i + 1) * (rad + 1) + j;
      const cIdx = (i + 1) * (rad + 1) + j + 1;
      const d = i * (rad + 1) + j + 1;
      indices.push(a, b, d, b, cIdx, d);
    }
  }

  if (opts.caps && !closed) {
    const C = new THREE.Vector3();
    [0, 1].forEach((endIdx) => {
      const t = endIdx;
      c.getPointAt(t, C);
      const centre = positions.length / 3;
      positions.push(C.x, C.y, C.z);
      uvs.push(t, 0.5);
      const ring = endIdx === 0 ? 0 : segs;
      for (let j = 0; j < rad; j++) {
        const a = ring * (rad + 1) + j;
        const b = ring * (rad + 1) + j + 1;
        if (endIdx === 0) indices.push(centre, b, a);
        else indices.push(centre, a, b);
      }
    });
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function sculptGeometry(geo, fn) {
  const pos = geo.getAttribute("position");
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    fn(v);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

// ------------------------------------------------------------------ 1. SKULL

function buildSkull() {
  const g = new THREE.Group();
  const bone = stdMat(0xefe4cf, 0.55);
  const sutureBone = stdMat(0xe5d6ba, 0.58);
  const cavity = stdMat(0x52453c, 0.62);
  const toothMat = stdMat(0xfaf6eb, 0.42);

  const craniumGeo = sculptGeometry(new THREE.SphereGeometry(1, 44, 34), (v) => {
    v.x *= 0.84;
    v.y *= 0.94;
    v.z *= 1.06;
    if (v.z > 0) {
      v.x *= 1 - 0.14 * Math.pow(v.z, 1.4);
    } else {
      v.x *= 1 + 0.08 * Math.sin(-v.z * Math.PI);
    }
    if (v.y < -0.35) {
      v.y = -0.35 + (v.y + 0.35) * 0.45;
    }
    const sagittal = Math.exp(-Math.pow(v.x / 0.04, 2)) * (v.y > 0.3 ? 0.018 : 0);
    const coronal = Math.exp(-Math.pow((v.z - 0.12) / 0.045, 2)) * (v.y > 0 ? 0.015 : 0);
    v.multiplyScalar(1 - sagittal - coronal);
  });
  addPart(g, "cranium-vault", craniumGeo, bone, [0, 0.36, -0.08]);

  for (const s of [-1, 1]) {
    addPart(g, `temporal-${s}`, new THREE.SphereGeometry(0.42, 22, 18), sutureBone, [s * 0.64, 0.04, -0.14], [0, 0, s * 0.15], [0.55, 0.95, 1.15]);
    addPart(g, `mastoid-${s}`, new THREE.ConeGeometry(0.11, 0.28, 16), bone, [s * 0.56, -0.34, -0.34], [Math.PI, 0, s * 0.18]);
    addPart(
      g,
      `zygomatic-arch-${s}`,
      taperedTube(
        curve([
          [s * 0.52, -0.08, 0.62],
          [s * 0.72, -0.12, 0.35],
          [s * 0.73, -0.10, 0.05],
          [s * 0.62, -0.06, -0.16],
        ]),
        { segments: 24, radial: 12, radius: (t) => 0.075 - 0.015 * Math.sin(t * Math.PI), flatten: () => 1.35, caps: true },
      ),
      bone,
    );
    addPart(g, `zygomatic-body-${s}`, new THREE.SphereGeometry(0.22, 20, 16), bone, [s * 0.45, -0.16, 0.62], [0, 0, 0], [1.0, 0.85, 0.8]);
    addPart(
      g,
      `orbit-rim-${s}`,
      new THREE.TorusGeometry(0.19, 0.065, 14, 28),
      bone,
      [s * 0.31, 0.08, 0.74],
      [0.08, s * 0.18, 0],
      [1.06, 0.92, 0.8],
    );
    addPart(g, `orbit-socket-${s}`, new THREE.SphereGeometry(0.17, 18, 14), cavity, [s * 0.30, 0.08, 0.64], [0, 0, 0], [1, 0.9, 0.9]);
  }

  addPart(g, "nasal-bridge", new THREE.CylinderGeometry(0.08, 0.13, 0.34, 16), bone, [0, 0.02, 0.83], [-0.32, 0, 0], [0.95, 1, 0.7]);
  addPart(g, "nasal-aperture", new THREE.ConeGeometry(0.12, 0.25, 14), cavity, [0, -0.14, 0.78], [0.1, 0, 0], [0.85, 1, 0.65]);

  const maxillaGeo = sculptGeometry(new THREE.CylinderGeometry(0.42, 0.38, 0.34, 28, 8, false, -Math.PI * 0.48, Math.PI * 0.96), (v) => {
    v.z *= 0.9;
  });
  addPart(g, "maxilla", maxillaGeo, bone, [0, -0.32, 0.42]);

  for (let i = -5; i <= 5; i++) {
    const angle = (i / 6) * 1.15;
    const tx = Math.sin(angle) * 0.31;
    const tz = Math.cos(angle) * 0.35 + 0.44;
    addPart(g, `upper-tooth-${i}`, new THREE.BoxGeometry(0.055, 0.09, 0.05), toothMat, [tx, -0.49, tz], [0, angle, 0]);
    addPart(g, `lower-tooth-${i}`, new THREE.BoxGeometry(0.05, 0.085, 0.048), toothMat, [tx * 0.95, -0.59, tz - 0.02], [0, angle, 0]);
  }

  const mandibleCurve = curve([
    [-0.58, -0.12, 0.04],
    [-0.55, -0.56, 0.14],
    [-0.36, -0.74, 0.48],
    [0, -0.78, 0.76],
    [0.36, -0.74, 0.48],
    [0.55, -0.56, 0.14],
    [0.58, -0.12, 0.04],
  ]);
  addPart(
    g,
    "mandible",
    taperedTube(mandibleCurve, {
      segments: 48,
      radial: 14,
      radius: (t) => 0.075 + 0.035 * Math.sin(t * Math.PI),
      flatten: () => 1.55,
      caps: true,
    }),
    bone,
  );
  addPart(g, "chin", new THREE.SphereGeometry(0.14, 18, 14), bone, [0, -0.78, 0.75], [0, 0, 0], [1.25, 0.95, 0.85]);
  addPart(g, "foramen-magnum", new THREE.TorusGeometry(0.18, 0.05, 12, 24), cavity, [0, -0.48, -0.32], [Math.PI / 2, 0, 0]);

  return {
    group: g,
    landmarks: {
      frontal: [0, 0.65, 0.78],
      parietal: [0.58, 0.88, -0.12],
      temporal: [-0.78, 0.08, -0.12],
      occipital: [0, 0.25, -1.12],
      zygomatic: [0.64, -0.12, 0.56],
      maxilla: [-0.22, -0.32, 0.78],
      mandible: [0.05, -0.78, 0.82],
      "foramen-magnum": [0, -0.5, -0.32],
    },
  };
}

// ------------------------------------------------------------------ 2. SPINE

function buildSpine() {
  const g = new THREE.Group();
  const bone = stdMat(0xefe4cf, 0.56);
  const discMat = stdMat(0x88a2b5, 0.45);
  const nerveMat = stdMat(0xf4dc8d, 0.48);

  const spineCenter = (t) => {
    const y = (0.5 - t) * 5.2;
    let z = 0;
    if (t < 0.28) {
      z = Math.sin((t / 0.28) * Math.PI) * 0.26;
    } else if (t < 0.68) {
      z = -Math.sin(((t - 0.28) / 0.4) * Math.PI) * 0.42;
    } else if (t < 0.88) {
      z = Math.sin(((t - 0.68) / 0.2) * Math.PI) * 0.28;
    } else {
      z = -((t - 0.88) / 0.12) * 0.36;
    }
    return [0, y, z];
  };

  const cordPts = [];
  for (let i = 0; i <= 28; i++) {
    const t = i / 28;
    const [, y, z] = spineCenter(t * 0.82);
    cordPts.push([0, y, z - 0.22]);
  }
  addPart(g, "spinal-cord", taperedTube(curve(cordPts), { segments: 44, radial: 12, radius: (t) => 0.085 - 0.03 * t, caps: true }), nerveMat);

  const totalV = 24;
  for (let i = 0; i < totalV; i++) {
    const t = (i / (totalV - 1)) * 0.84;
    const [x, y, z] = spineCenter(t);
    const scale = 0.62 + (i / totalV) * 0.56;
    const tilt = i < 7 ? 0.08 : i < 19 ? -0.14 : 0.12;

    addPart(g, `vert-body-${i}`, new THREE.CylinderGeometry(0.24 * scale, 0.25 * scale, 0.125, 20), bone, [x, y, z], [tilt, 0, 0]);
    const spinousLen = i < 7 ? 0.24 : i < 19 ? 0.34 : 0.26;
    const spinousTilt = i < 7 ? 0.25 : i < 19 ? 0.55 : 0.18;
    addPart(
      g,
      `vert-spinous-${i}`,
      new THREE.BoxGeometry(0.065 * scale, 0.09 * scale, spinousLen),
      bone,
      [x, y - (i >= 7 && i < 19 ? 0.05 : 0), z - 0.26 * scale - spinousLen * 0.4],
      [spinousTilt, 0, 0],
    );
    for (const s of [-1, 1]) {
      addPart(
        g,
        `vert-tp-${i}-${s}`,
        new THREE.CylinderGeometry(0.04 * scale, 0.055 * scale, 0.26 * scale, 10),
        bone,
        [x + s * 0.28 * scale, y, z - 0.16 * scale],
        [0, 0, s * Math.PI * 0.45],
      );
      if (i % 2 === 0) {
        addPart(
          g,
          `nerve-root-${i}-${s}`,
          taperedTube(
            curve([
              [0, y, z - 0.2],
              [s * 0.22 * scale, y - 0.04, z - 0.15 * scale],
              [s * 0.42 * scale, y - 0.12, z - 0.05],
            ]),
            { segments: 10, radial: 8, radius: () => 0.025, caps: true },
          ),
          nerveMat,
        );
      }
    }

    if (i < totalV - 1 && i > 0) {
      const nextT = ((i + 1) / (totalV - 1)) * 0.84;
      const [, ny, nz] = spineCenter(nextT);
      addPart(
        g,
        `disc-${i}`,
        new THREE.CylinderGeometry(0.235 * scale, 0.235 * scale, 0.058, 20),
        discMat,
        [0, (y + ny) / 2, (z + nz) / 2],
        [tilt, 0, 0],
      );
    }
  }

  const sacrumGeo = sculptGeometry(new THREE.ConeGeometry(0.55, 0.78, 22, 8), (v) => {
    v.x *= 1.15;
    v.z *= 0.48;
  });
  addPart(g, "sacrum", sacrumGeo, bone, [0, -2.28, -0.18], [Math.PI + 0.35, 0, 0]);
  addPart(g, "coccyx", new THREE.ConeGeometry(0.12, 0.28, 12), bone, [0, -2.68, -0.24], [Math.PI + 0.52, 0, 0]);

  return {
    group: g,
    landmarks: {
      cervical: [0, 2.2, 0.26],
      thoracic: [0, 0.45, -0.45],
      lumbar: [0, -1.25, 0.32],
      sacrum: [0, -2.25, -0.25],
      coccyx: [0, -2.68, -0.28],
      "intervertebral-disc": [0.22, -0.95, 0.22],
      "spinous-process": [0, 0.35, -0.92],
      "spinal-cord": [0.18, 1.15, -0.35],
    },
  };
}

// ------------------------------------------------------------------ 3. RIBCAGE

function buildRibcage() {
  const g = new THREE.Group();
  const bone = stdMat(0xefe4cf, 0.55);
  const cartilage = stdMat(0x9fb8c7, 0.44);

  for (let i = 0; i < 12; i++) {
    const y = 1.25 - i * 0.22;
    const z = -0.78 - Math.sin((i / 11) * Math.PI) * 0.16;
    addPart(g, `t-vert-${i}`, new THREE.CylinderGeometry(0.18, 0.19, 0.16, 16), bone, [0, y, z]);
    addPart(g, `t-spin-${i}`, new THREE.BoxGeometry(0.06, 0.08, 0.24), bone, [0, y - 0.03, z - 0.22], [0.45, 0, 0]);
  }

  addPart(g, "manubrium", new THREE.CylinderGeometry(0.24, 0.17, 0.36, 12), bone, [0, 0.92, 0.88], [0.16, 0, 0], [1.1, 1, 0.32]);
  addPart(g, "sternum-body", new THREE.BoxGeometry(0.24, 0.86, 0.09), bone, [0, 0.32, 0.97], [-0.04, 0, 0]);
  addPart(g, "xiphoid", new THREE.ConeGeometry(0.075, 0.22, 10), cartilage, [0, -0.22, 0.96], [Math.PI, 0, 0], [1, 1, 0.4]);

  for (const s of [-1, 1]) {
    addPart(
      g,
      `clavicle-${s}`,
      taperedTube(
        curve([
          [s * 0.14, 1.10, 0.86],
          [s * 0.52, 1.16, 0.78],
          [s * 0.98, 1.14, 0.42],
          [s * 1.28, 1.12, 0.22],
        ]),
        { segments: 24, radial: 12, radius: () => 0.055, caps: true },
      ),
      bone,
    );
  }

  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const yPost = 1.22 - i * 0.21;
    const yAnt = 1.02 - i * 0.205;
    const width = 0.72 + Math.sin(Math.pow(t, 0.72) * Math.PI * 0.88) * 0.68;
    const depthAnt = 0.88 - Math.max(0, i - 6) * 0.08;
    const zPost = -0.78 - Math.sin(t * Math.PI) * 0.16;
    const isFloating = i >= 10;
    const isFalse = i >= 7 && i <= 9;

    for (const s of [-1, 1]) {
      const pts = [
        [s * 0.14, yPost, zPost],
        [s * width * 0.72, yPost - 0.04, zPost - 0.06],
        [s * width * 1.06, (yPost + yAnt) / 2, 0.05],
        [s * width * (isFloating ? 0.65 : 0.78), yAnt + 0.02, isFloating ? -0.05 : depthAnt * 0.62],
      ];
      if (!isFloating) {
        pts.push([s * width * 0.45, yAnt - 0.02, depthAnt * 0.88]);
      }
      addPart(
        g,
        `rib-${i + 1}-${s}`,
        taperedTube(curve(pts), {
          segments: 28,
          radial: 10,
          radius: () => 0.036,
          flatten: () => 1.55,
          caps: true,
        }),
        bone,
      );

      if (!isFloating) {
        const endPos = isFalse
          ? [s * 0.34, -0.08 - (i - 7) * 0.04, 0.88]
          : [s * 0.13, i === 0 ? 1.02 : 0.76 - (i - 1) * 0.135, 0.94];
        addPart(
          g,
          `cartilage-${i + 1}-${s}`,
          taperedTube(
            curve([
              [s * width * 0.45, yAnt - 0.02, depthAnt * 0.88],
              [s * width * 0.28, (yAnt + endPos[1]) / 2, 0.94],
              endPos,
            ]),
            { segments: 16, radial: 10, radius: () => 0.034, flatten: () => 1.35, caps: true },
          ),
          cartilage,
        );
      }
    }
  }

  return {
    group: g,
    landmarks: {
      manubrium: [0, 0.95, 0.92],
      sternum: [0, 0.35, 1.02],
      xiphoid: [0, -0.22, 0.98],
      clavicle: [0.68, 1.16, 0.68],
      "true-ribs": [-1.05, 0.48, 0.55],
      "costal-cartilage": [0.42, 0.12, 0.94],
      "floating-ribs": [-0.95, -1.05, -0.05],
      "thoracic-vertebrae": [0, 0.35, -0.96],
    },
  };
}

// ------------------------------------------------------------------ 4. PELVIS

function buildPelvis() {
  const g = new THREE.Group();
  const bone = stdMat(0xefe4cf, 0.55);
  const cartilage = stdMat(0x93aebf, 0.46);

  const sacrumGeo = sculptGeometry(new THREE.ConeGeometry(0.46, 0.72, 20, 8), (v) => {
    v.x *= 1.15;
    v.z *= 0.42;
  });
  addPart(g, "sacrum", sacrumGeo, bone, [0, 0.05, -0.58], [Math.PI + 0.34, 0, 0]);
  addPart(g, "coccyx", new THREE.ConeGeometry(0.11, 0.24, 12), bone, [0, -0.34, -0.48], [Math.PI + 0.75, 0, 0]);

  for (const s of [-1, 1]) {
    const iliumGeo = sculptGeometry(new THREE.SphereGeometry(0.62, 28, 22), (v) => {
      v.x *= 0.22;
      v.y *= 0.96;
      v.z *= 0.88;
      if (v.y > 0) {
        v.x += s * 0.18 * v.y;
      }
    });
    addPart(g, `ilium-${s}`, iliumGeo, bone, [s * 0.78, 0.32, -0.14], [0.18, s * -0.48, s * -0.42]);

    addPart(
      g,
      `iliac-crest-${s}`,
      taperedTube(
        curve([
          [s * 0.38, 0.56, -0.52],
          [s * 0.92, 0.74, -0.18],
          [s * 1.08, 0.62, 0.26],
          [s * 0.88, 0.26, 0.54],
        ]),
        { segments: 24, radial: 12, radius: () => 0.068, caps: true },
      ),
      bone,
    );

    addPart(g, `acetabulum-${s}`, new THREE.TorusGeometry(0.2, 0.068, 14, 24), bone, [s * 0.68, -0.22, 0.12], [0.15, s * Math.PI * 0.42, 0]);
    addPart(g, `acetabulum-cup-${s}`, new THREE.SphereGeometry(0.18, 18, 14), stdMat(0x889fb0, 0.48), [s * 0.64, -0.22, 0.11]);

    addPart(
      g,
      `pubis-sup-${s}`,
      taperedTube(
        curve([
          [s * 0.62, -0.24, 0.18],
          [s * 0.36, -0.42, 0.46],
          [s * 0.07, -0.50, 0.58],
        ]),
        { segments: 18, radial: 10, radius: () => 0.065, caps: true },
      ),
      bone,
    );
    addPart(
      g,
      `ischium-${s}`,
      taperedTube(
        curve([
          [s * 0.62, -0.28, -0.02],
          [s * 0.64, -0.68, -0.08],
          [s * 0.44, -0.78, 0.18],
          [s * 0.10, -0.60, 0.52],
        ]),
        { segments: 22, radial: 10, radius: (t) => 0.075 + 0.035 * Math.exp(-Math.pow((t - 0.42) / 0.2, 2)), caps: true },
      ),
      bone,
    );
  }

  addPart(g, "pubic-symphysis", new THREE.BoxGeometry(0.1, 0.22, 0.12), cartilage, [0, -0.54, 0.57]);

  return {
    group: g,
    landmarks: {
      "iliac-crest": [0.98, 0.72, -0.02],
      ilium: [-0.88, 0.36, -0.05],
      sacrum: [0, 0.12, -0.68],
      acetabulum: [0.76, -0.22, 0.14],
      "pubic-symphysis": [0, -0.54, 0.64],
      ischium: [-0.56, -0.78, 0.05],
      "pelvic-inlet": [0, -0.05, 0.1],
    },
  };
}

// ------------------------------------------------------------------ 5. KNEE JOINT

function buildKnee() {
  const g = new THREE.Group();
  const bone = stdMat(0xefe4cf, 0.56);
  const cartilage = stdMat(0x9dc2d6, 0.42);
  const meniscusMat = stdMat(0x7fa7bf, 0.46);
  const ligMat = stdMat(0xe7dec8, 0.48);
  const tendonMat = stdMat(0xdcd0b8, 0.5);

  addPart(g, "femur-shaft", new THREE.CylinderGeometry(0.32, 0.44, 1.35, 24), bone, [0, 1.02, 0]);
  for (const s of [-1, 1]) {
    addPart(g, `femur-condyle-${s}`, new THREE.SphereGeometry(0.36, 26, 20), bone, [s * 0.28, 0.26, -0.04], [0, 0, 0], [0.85, 0.95, 1.18]);
    addPart(g, `femur-cartilage-${s}`, new THREE.SphereGeometry(0.345, 24, 18), cartilage, [s * 0.28, 0.18, 0.01], [0, 0, 0], [0.82, 0.72, 1.12]);
  }

  addPart(g, "tibia-shaft", new THREE.CylinderGeometry(0.46, 0.30, 1.35, 24), bone, [-0.04, -0.95, -0.02]);
  addPart(g, "tibia-plateau", new THREE.CylinderGeometry(0.56, 0.48, 0.22, 26), bone, [-0.04, -0.26, -0.02], [0, 0, 0], [1.14, 1, 0.9]);
  addPart(g, "tibia-cartilage", new THREE.CylinderGeometry(0.52, 0.52, 0.06, 26), cartilage, [-0.04, -0.14, -0.02], [0, 0, 0], [1.1, 1, 0.86]);

  addPart(g, "fibula-head", new THREE.SphereGeometry(0.18, 18, 14), bone, [0.58, -0.42, -0.22], [0, 0, 0], [0.9, 1.15, 0.9]);
  addPart(g, "fibula-shaft", new THREE.CylinderGeometry(0.11, 0.09, 1.18, 16), bone, [0.58, -1.04, -0.22]);

  for (const s of [-1, 1]) {
    addPart(
      g,
      `meniscus-${s}`,
      new THREE.TorusGeometry(0.24, 0.065, 12, 24, Math.PI * 1.55),
      meniscusMat,
      [s * 0.26, -0.07, -0.02],
      [Math.PI / 2, 0, s > 0 ? Math.PI * 0.72 : -Math.PI * 0.28],
    );
  }

  addPart(
    g,
    "acl",
    taperedTube(
      curve([
        [-0.04, -0.14, 0.14],
        [0.04, 0.04, 0.0],
        [0.12, 0.22, -0.16],
      ]),
      { segments: 18, radial: 10, radius: () => 0.052, caps: true },
    ),
    ligMat,
  );
  addPart(
    g,
    "pcl",
    taperedTube(
      curve([
        [0.04, -0.14, -0.20],
        [-0.02, 0.05, -0.06],
        [-0.10, 0.24, 0.10],
      ]),
      { segments: 18, radial: 10, radius: () => 0.054, caps: true },
    ),
    ligMat,
  );

  addPart(
    g,
    "mcl",
    taperedTube(
      curve([
        [-0.56, 0.34, -0.02],
        [-0.64, -0.05, -0.02],
        [-0.52, -0.46, 0.04],
      ]),
      { segments: 18, radial: 10, radius: () => 0.055, flatten: () => 2.1, caps: true },
    ),
    ligMat,
  );
  addPart(
    g,
    "lcl",
    taperedTube(
      curve([
        [0.56, 0.32, -0.08],
        [0.64, -0.06, -0.14],
        [0.58, -0.42, -0.22],
      ]),
      { segments: 18, radial: 10, radius: () => 0.046, caps: true },
    ),
    ligMat,
  );

  addPart(g, "patella", new THREE.SphereGeometry(0.24, 22, 18), bone, [0, 0.22, 0.56], [0, 0, 0], [1.05, 1.15, 0.55]);
  addPart(
    g,
    "quad-tendon",
    taperedTube(
      curve([
        [0, 1.35, 0.36],
        [0, 0.78, 0.50],
        [0, 0.38, 0.56],
      ]),
      { segments: 16, radial: 10, radius: () => 0.09, flatten: () => 0.42, caps: true },
    ),
    tendonMat,
  );
  addPart(
    g,
    "patellar-ligament",
    taperedTube(
      curve([
        [0, 0.04, 0.55],
        [0, -0.28, 0.48],
        [-0.02, -0.58, 0.40],
      ]),
      { segments: 16, radial: 10, radius: () => 0.075, flatten: () => 0.42, caps: true },
    ),
    tendonMat,
  );

  return {
    group: g,
    landmarks: {
      femur: [0, 1.05, 0.32],
      patella: [0, 0.22, 0.68],
      "patellar-ligament": [0, -0.32, 0.52],
      meniscus: [-0.46, -0.07, 0.12],
      acl: [0.06, 0.04, 0.12],
      mcl: [-0.66, -0.05, 0.0],
      tibia: [-0.04, -1.0, 0.34],
      fibula: [0.64, -0.58, -0.22],
    },
  };
}

// ------------------------------------------------------------------ 6. BICEPS BRACHII

function buildBiceps() {
  const g = new THREE.Group();
  const bone = stdMat(0xefe4cf, 0.55);
  const muscle = stdMat(0xb64542, 0.5);
  const deepMuscle = stdMat(0x9a3736, 0.54);
  const tendon = stdMat(0xe7dfd1, 0.44);

  addPart(g, "humerus-head", new THREE.SphereGeometry(0.28, 22, 18), bone, [-0.12, 1.48, -0.14]);
  addPart(g, "humerus-shaft", new THREE.CylinderGeometry(0.17, 0.19, 2.25, 20), bone, [-0.06, 0.32, -0.16]);
  addPart(g, "coracoid", new THREE.CylinderGeometry(0.08, 0.11, 0.34, 12), bone, [0.22, 1.56, 0.08], [0.5, 0, -0.6]);

  addPart(g, "radius", new THREE.CylinderGeometry(0.11, 0.13, 1.25, 16), bone, [0.08, -1.25, 0.18], [-0.45, 0, 0]);
  addPart(g, "ulna", new THREE.CylinderGeometry(0.13, 0.09, 1.32, 16), bone, [-0.12, -1.28, 0.06], [-0.45, 0, 0]);

  addPart(
    g,
    "brachialis",
    taperedTube(
      curve([
        [-0.06, 0.35, -0.02],
        [-0.06, -0.25, 0.04],
        [-0.1, -0.82, -0.02],
      ]),
      { segments: 24, radial: 14, radius: (t) => 0.1 + 0.16 * Math.sin(t * Math.PI), flatten: () => 1.25, caps: true },
    ),
    deepMuscle,
  );

  addPart(
    g,
    "long-head-tendon",
    taperedTube(
      curve([
        [-0.14, 1.68, -0.04],
        [-0.20, 1.42, 0.18],
        [-0.18, 1.05, 0.22],
      ]),
      { segments: 18, radial: 10, radius: () => 0.055, caps: true },
    ),
    tendon,
  );
  addPart(
    g,
    "long-head-belly",
    taperedTube(
      curve([
        [-0.18, 1.05, 0.22],
        [-0.20, 0.42, 0.38],
        [-0.14, -0.22, 0.32],
        [-0.06, -0.58, 0.18],
      ]),
      {
        segments: 34,
        radial: 18,
        radius: (t) => 0.075 + 0.22 * Math.pow(Math.sin(t * Math.PI), 0.75),
        flatten: () => 1.1,
        caps: true,
      },
    ),
    muscle,
  );

  addPart(
    g,
    "short-head-tendon",
    taperedTube(
      curve([
        [0.24, 1.54, 0.10],
        [0.20, 1.24, 0.20],
        [0.16, 0.98, 0.24],
      ]),
      { segments: 16, radial: 10, radius: () => 0.055, caps: true },
    ),
    tendon,
  );
  addPart(
    g,
    "short-head-belly",
    taperedTube(
      curve([
        [0.16, 0.98, 0.24],
        [0.18, 0.38, 0.36],
        [0.12, -0.22, 0.30],
        [0.04, -0.58, 0.18],
      ]),
      {
        segments: 34,
        radial: 18,
        radius: (t) => 0.07 + 0.2 * Math.pow(Math.sin(t * Math.PI), 0.75),
        flatten: () => 1.1,
        caps: true,
      },
    ),
    muscle,
  );

  addPart(
    g,
    "distal-tendon",
    taperedTube(
      curve([
        [-0.01, -0.55, 0.19],
        [0.04, -0.80, 0.14],
        [0.08, -1.02, 0.10],
      ]),
      { segments: 18, radial: 12, radius: (t) => 0.095 - 0.035 * t, caps: true },
    ),
    tendon,
  );
  addPart(
    g,
    "aponeurosis",
    new THREE.PlaneGeometry(0.32, 0.36),
    stdMat(0xe7dfd1, 0.48, { side: THREE.DoubleSide }),
    [0.16, -0.78, 0.22],
    [-0.25, 0.4, -0.35],
  );

  return {
    group: g,
    landmarks: {
      "long-head": [-0.24, 0.42, 0.56],
      "short-head": [0.22, 0.38, 0.54],
      "proximal-tendon": [-0.20, 1.32, 0.22],
      "coracoid-origin": [0.25, 1.54, 0.14],
      "distal-tendon": [0.05, -0.82, 0.24],
      brachialis: [-0.24, -0.25, 0.04],
      humerus: [-0.14, 0.82, -0.32],
    },
  };
}

// ------------------------------------------------------------------ 7. EAR

function buildEar() {
  const g = new THREE.Group();
  const skin = stdMat(0xe8b48c, 0.58);
  const canalMat = stdMat(0xc98b70, 0.58);
  const tmMat = stdMat(0xdfd3bc, 0.42);
  const ossicleMat = stdMat(0xf4ecd9, 0.45);
  const cochleaMat = stdMat(0x7ca2d6, 0.46);
  const sccMat = stdMat(0x8899e0, 0.46);
  const nerveMat = stdMat(0xf4de96, 0.48);

  addPart(
    g,
    "auricle-helix",
    taperedTube(
      curve([
        [-1.85, 0.22, 0.36],
        [-1.92, 0.78, 0.18],
        [-2.04, 0.94, -0.22],
        [-2.12, 0.46, -0.58],
        [-2.06, -0.24, -0.56],
        [-1.94, -0.78, -0.26],
        [-1.86, -0.92, 0.06],
      ]),
      { segments: 44, radial: 14, radius: (t) => 0.095 + 0.045 * Math.exp(-Math.pow((t - 0.92) / 0.12, 2)), caps: true },
    ),
    skin,
  );
  addPart(g, "auricle-concha", new THREE.SphereGeometry(0.45, 22, 18), skin, [-1.84, 0.04, -0.14], [0, 0.2, 0], [0.35, 1.38, 0.88]);
  addPart(g, "tragus", new THREE.SphereGeometry(0.16, 14, 12), skin, [-1.76, -0.05, 0.26], [0, 0, 0], [0.65, 1.2, 0.8]);

  addPart(
    g,
    "ear-canal",
    taperedTube(
      curve([
        [-1.72, -0.04, 0.02],
        [-1.24, 0.02, 0.04],
        [-0.78, -0.02, 0.02],
      ]),
      { segments: 24, radial: 16, radius: () => 0.21, flatten: () => 1.15, caps: false },
    ),
    canalMat,
  );

  addPart(g, "tympanic-membrane", new THREE.ConeGeometry(0.26, 0.1, 24), tmMat, [-0.66, -0.02, 0.02], [0, 0, -Math.PI * 0.46]);

  addPart(
    g,
    "malleus",
    taperedTube(
      curve([
        [-0.63, -0.03, 0.02],
        [-0.56, 0.14, 0.02],
        [-0.50, 0.28, 0.0],
      ]),
      { segments: 14, radial: 10, radius: (t) => 0.032 + 0.045 * Math.pow(t, 2), caps: true },
    ),
    ossicleMat,
  );
  addPart(
    g,
    "incus",
    taperedTube(
      curve([
        [-0.46, 0.27, 0.0],
        [-0.32, 0.22, -0.04],
        [-0.28, 0.02, 0.02],
      ]),
      { segments: 14, radial: 10, radius: (t) => 0.058 - 0.026 * t, caps: true },
    ),
    ossicleMat,
  );
  addPart(
    g,
    "stapes",
    taperedTube(
      curve([
        [-0.26, 0.02, 0.02],
        [-0.14, 0.06, 0.05],
        [-0.04, 0.02, 0.02],
      ]),
      { segments: 12, radial: 8, radius: () => 0.026, caps: true },
    ),
    ossicleMat,
  );

  addPart(
    g,
    "eustachian-tube",
    taperedTube(
      curve([
        [-0.46, -0.22, 0.12],
        [-0.25, -0.48, 0.28],
        [0.05, -0.78, 0.45],
      ]),
      { segments: 20, radial: 12, radius: (t) => 0.075 + 0.035 * t, caps: true },
    ),
    canalMat,
  );

  const cochleaPts = [];
  const turns = 2.6;
  for (let i = 0; i <= 110; i++) {
    const t = i / 110;
    const th = t * turns * Math.PI * 2;
    const r = 0.42 * (1 - 0.72 * t);
    const x = 0.34 + t * 0.38;
    const y = -0.18 + r * Math.sin(th);
    const z = 0.12 + r * Math.cos(th);
    cochleaPts.push([x, y, z]);
  }
  addPart(
    g,
    "cochlea",
    taperedTube(curve(cochleaPts), { segments: 100, radial: 14, radius: (t) => 0.11 * (1 - 0.65 * t), caps: true }),
    cochleaMat,
  );

  addPart(g, "vestibule", new THREE.SphereGeometry(0.22, 20, 16), sccMat, [0.34, 0.14, -0.08]);
  const canalDefs = [
    [Math.PI / 2, 0, 0.35],
    [0, Math.PI / 4, 0],
    [0, -Math.PI / 4, 0],
  ];
  canalDefs.forEach((rot, idx) => {
    const arcPts = [];
    const euler = new THREE.Euler(...rot);
    for (let i = 0; i <= 28; i++) {
      const a = -0.4 + (i / 28) * Math.PI * 1.6;
      const p = new THREE.Vector3(Math.cos(a) * 0.36, Math.sin(a) * 0.36, 0).applyEuler(euler);
      arcPts.push([p.x + 0.42, p.y + 0.32, p.z - 0.16]);
    }
    addPart(
      g,
      `scc-${idx}`,
      taperedTube(curve(arcPts), {
        segments: 34,
        radial: 10,
        radius: (t) => 0.048 + 0.042 * Math.exp(-Math.pow((t - 0.08) / 0.09, 2)),
        caps: true,
      }),
      sccMat,
    );
  });

  addPart(
    g,
    "vestibulocochlear-nerve",
    taperedTube(
      curve([
        [0.62, -0.08, 0.04],
        [1.12, -0.02, -0.02],
        [1.68, 0.04, -0.04],
      ]),
      { segments: 20, radial: 12, radius: (t) => 0.08 + 0.03 * t, caps: true },
    ),
    nerveMat,
  );

  return {
    group: g,
    landmarks: {
      auricle: [-2.08, 0.35, -0.42],
      "ear-canal": [-1.25, 0.08, 0.18],
      "tympanic-membrane": [-0.66, -0.02, 0.24],
      ossicles: [-0.44, 0.24, 0.08],
      "eustachian-tube": [-0.1, -0.62, 0.36],
      cochlea: [0.46, -0.22, 0.44],
      "semicircular-canals": [0.46, 0.62, -0.2],
      "cochlear-nerve": [1.35, 0.04, 0.05],
    },
  };
}

// ------------------------------------------------------------------ 8. STOMACH

function buildStomach() {
  const g = new THREE.Group();
  const serosa = stdMat(0xd4756c, 0.48);
  const sphincterMat = stdMat(0xc05e56, 0.52);
  const rugaeMat = stdMat(0xe08d85, 0.54);

  const stomachPts = [
    [-0.25, 1.48, -0.08],
    [-0.22, 1.02, -0.04],
    [-0.58, 0.92, 0.0],
    [-0.64, 0.22, 0.08],
    [-0.36, -0.58, 0.16],
    [0.22, -0.82, 0.18],
    [0.72, -0.62, 0.10],
    [1.08, -0.48, -0.04],
    [1.22, -0.92, -0.14],
  ];

  addPart(
    g,
    "stomach-wall",
    taperedTube(curve(stomachPts), {
      segments: 76,
      radial: 26,
      radius: (t) => {
        if (t < 0.16) return 0.16 + (t / 0.16) * 0.2;
        if (t < 0.55) return 0.36 + 0.38 * Math.sin(((t - 0.16) / 0.39) * Math.PI);
        if (t < 0.78) return 0.36 - 0.18 * ((t - 0.55) / 0.23);
        return 0.17;
      },
      flatten: () => 0.84,
      caps: true,
    }),
    serosa,
  );

  addPart(g, "fundus", new THREE.SphereGeometry(0.52, 28, 22), serosa, [-0.62, 0.92, -0.02], [0, 0, 0.2], [1.05, 1.1, 0.88]);
  addPart(g, "pyloric-sphincter", new THREE.TorusGeometry(0.19, 0.055, 14, 24), sphincterMat, [0.74, -0.61, 0.09], [0.2, 1.15, 0]);

  for (let i = -1; i <= 1; i++) {
    addPart(
      g,
      `rugae-relief-${i}`,
      taperedTube(
        curve([
          [-0.45 + i * 0.14, 0.65, 0.32],
          [-0.42 + i * 0.16, 0.05, 0.52],
          [-0.18 + i * 0.12, -0.52, 0.44],
        ]),
        { segments: 22, radial: 10, radius: () => 0.045, caps: true },
      ),
      rugaeMat,
    );
  }

  return {
    group: g,
    landmarks: {
      esophagus: [-0.25, 1.44, 0.08],
      cardia: [-0.24, 0.98, 0.24],
      fundus: [-0.72, 1.28, 0.14],
      body: [-0.52, 0.18, 0.62],
      "greater-curvature": [-1.05, -0.05, 0.12],
      "lesser-curvature": [0.02, 0.25, 0.22],
      pylorus: [0.74, -0.62, 0.26],
      duodenum: [1.18, -0.78, -0.04],
    },
  };
}

// ------------------------------------------------------------------ 9. SPLEEN

function buildSpleen() {
  const g = new THREE.Group();
  const parenchyma = stdMat(0x7d3551, 0.48);
  const capsule = stdMat(0x8e415e, 0.46);
  const arteryMat = stdMat(0xc94242, 0.45);
  const veinMat = stdMat(0x456eb0, 0.46);
  const lymphMat = stdMat(0x7aa67f, 0.5);

  const spleenGeo = sculptGeometry(new THREE.SphereGeometry(1, 44, 34), (v) => {
    v.x *= 0.65;
    v.y *= 1.18;
    v.z *= 0.88;
    v.x -= 0.24 * (1 - v.z * v.z * 0.5 - v.y * v.y * 0.4);
    if (v.x > 0.05) {
      v.x *= 0.65;
    }
    if (v.z > 0.35 && v.x > -0.25) {
      const n1 = Math.exp(-Math.pow((v.y - 0.38) / 0.14, 2));
      const n2 = Math.exp(-Math.pow((v.y + 0.18) / 0.14, 2));
      v.z -= 0.16 * (n1 + n2);
    }
  });
  addPart(g, "spleen-body", spleenGeo, parenchyma, [-0.1, 0, 0], [0.15, 0.2, -0.18]);
  addPart(g, "capsule-accent", new THREE.SphereGeometry(0.45, 20, 16), capsule, [-0.36, 0.2, -0.12], [0, 0, 0], [0.55, 1.35, 1.0]);

  addPart(
    g,
    "splenic-artery",
    taperedTube(
      curve([
        [1.15, 0.12, -0.1],
        [0.78, 0.22, 0.04],
        [0.44, 0.08, -0.04],
        [0.18, 0.18, 0.08],
      ]),
      { segments: 28, radial: 12, radius: (t) => 0.085 - 0.025 * t, caps: true },
    ),
    arteryMat,
  );
  addPart(
    g,
    "artery-branch-sup",
    taperedTube(
      curve([
        [0.24, 0.16, 0.04],
        [0.08, 0.48, 0.12],
        [-0.08, 0.68, 0.08],
      ]),
      { segments: 14, radial: 10, radius: () => 0.045, caps: true },
    ),
    arteryMat,
  );

  addPart(
    g,
    "splenic-vein",
    taperedTube(
      curve([
        [0.16, -0.18, 0.12],
        [0.52, -0.22, 0.08],
        [0.95, -0.20, -0.04],
        [1.22, -0.22, -0.12],
      ]),
      { segments: 26, radial: 12, radius: (t) => 0.075 + 0.02 * t, caps: true },
    ),
    veinMat,
  );

  [
    [0.36, 0.02, 0.18],
    [0.52, -0.08, 0.16],
    [0.28, -0.28, 0.18],
  ].forEach((p, idx) => {
    addPart(g, `lymph-node-${idx}`, new THREE.SphereGeometry(0.085, 14, 12), lymphMat, p, [0, 0, 0], [1.2, 0.9, 0.85]);
  });

  return {
    group: g,
    landmarks: {
      "diaphragmatic-surface": [-0.82, 0.18, -0.18],
      "superior-border": [-0.22, 0.72, 0.68],
      "superior-extremity": [-0.25, 1.08, -0.15],
      "inferior-extremity": [-0.15, -1.06, 0.25],
      hilum: [0.18, 0.02, 0.22],
      "splenic-artery": [0.78, 0.22, 0.12],
      "splenic-vein": [0.75, -0.22, 0.14],
      "lymph-nodes": [0.44, -0.06, 0.24],
    },
  };
}

// ------------------------------------------------------------------ 10. THYROID

function buildThyroid() {
  const g = new THREE.Group();
  const cartilage = stdMat(0xa5c0cf, 0.44);
  const thyroidMat = stdMat(0xc7645c, 0.48);
  const parathyroidMat = stdMat(0xe8b64c, 0.46);
  const arteryMat = stdMat(0xd64848, 0.46);

  addPart(g, "trachea-tube", new THREE.CylinderGeometry(0.28, 0.28, 2.35, 24), stdMat(0xc8958a, 0.56), [0, -0.15, -0.08]);
  for (let i = 0; i < 9; i++) {
    addPart(g, `trachea-ring-${i}`, new THREE.TorusGeometry(0.295, 0.032, 10, 24), cartilage, [0, -0.25 - i * 0.13, -0.08], [Math.PI / 2, 0, 0]);
  }

  addPart(g, "cricoid", new THREE.TorusGeometry(0.32, 0.065, 14, 26), cartilage, [0, 0.12, -0.05], [Math.PI / 2, 0, 0]);
  const tcGeo = sculptGeometry(new THREE.CylinderGeometry(0.4, 0.36, 0.52, 28, 8), (v) => {
    if (v.z > 0.12) {
      v.z += 0.16 * Math.exp(-Math.pow(v.x / 0.14, 2));
      if (v.y > 0.16 && Math.abs(v.x) < 0.12) v.y -= 0.09;
    }
  });
  addPart(g, "thyroid-cartilage", tcGeo, cartilage, [0, 0.62, 0.02]);

  for (const s of [-1, 1]) {
    const lobeGeo = sculptGeometry(new THREE.SphereGeometry(0.34, 26, 20), (v) => {
      v.x *= 0.72;
      v.y *= 1.65;
      v.z *= 0.92;
      if (v.y > 0) {
        v.x *= 1 - 0.25 * (v.y / 1.65);
        v.z *= 1 - 0.22 * (v.y / 1.65);
      }
    });
    addPart(g, `thyroid-lobe-${s}`, lobeGeo, thyroidMat, [s * 0.44, -0.32, 0.06], [0, s * -0.25, s * 0.12]);

    addPart(
      g,
      `sup-artery-${s}`,
      taperedTube(
        curve([
          [s * 0.72, 0.85, -0.05],
          [s * 0.56, 0.45, 0.06],
          [s * 0.44, 0.14, 0.12],
        ]),
        { segments: 18, radial: 10, radius: () => 0.036, caps: true },
      ),
      arteryMat,
    );

    addPart(g, `parathyroid-sup-${s}`, new THREE.SphereGeometry(0.065, 14, 12), parathyroidMat, [s * 0.42, -0.14, -0.26]);
    addPart(g, `parathyroid-inf-${s}`, new THREE.SphereGeometry(0.065, 14, 12), parathyroidMat, [s * 0.44, -0.58, -0.26]);
  }

  addPart(g, "isthmus", new THREE.BoxGeometry(0.56, 0.34, 0.18), thyroidMat, [0, -0.38, 0.24]);
  addPart(g, "pyramidal-lobe", new THREE.ConeGeometry(0.08, 0.36, 14), thyroidMat, [0.1, -0.06, 0.26], [0, 0, -0.12]);

  return {
    group: g,
    landmarks: {
      "right-lobe": [-0.52, -0.32, 0.22],
      "left-lobe": [0.52, -0.32, 0.22],
      isthmus: [0, -0.38, 0.35],
      "pyramidal-lobe": [0.1, -0.02, 0.32],
      "thyroid-cartilage": [0, 0.62, 0.48],
      trachea: [0, -0.95, 0.22],
      parathyroids: [0.46, -0.14, -0.32],
      "thyroid-artery": [-0.58, 0.46, 0.14],
    },
  };
}

// ------------------------------------------------------------------ 11. UTERUS

function buildUterus() {
  const g = new THREE.Group();
  const muscle = stdMat(0xc86b72, 0.5);
  const tubeMat = stdMat(0xd98084, 0.5);
  const ovaryMat = stdMat(0xe8d8bf, 0.48);
  const ligMat = stdMat(0xdfb8b4, 0.54);

  const uterusGeo = sculptGeometry(new THREE.SphereGeometry(0.62, 36, 28), (v) => {
    v.x *= 0.88;
    v.y *= 1.38;
    v.z *= 0.56;
    const yn = v.y / 1.38;
    if (yn > 0) {
      v.x *= 1 + 0.28 * yn;
    } else {
      v.x *= 1 + 0.42 * yn;
      v.z *= 1 + 0.25 * yn;
    }
  });
  addPart(g, "uterus-body", uterusGeo, muscle, [0, 0.12, 0]);
  addPart(g, "cervix", new THREE.CylinderGeometry(0.24, 0.22, 0.42, 24), muscle, [0, -0.82, 0]);
  addPart(
    g,
    "vaginal-canal",
    new THREE.CylinderGeometry(0.32, 0.30, 0.52, 24, 1, true),
    stdMat(0xb85e65, 0.52, { side: THREE.DoubleSide }),
    [0, -1.16, 0],
  );

  for (const s of [-1, 1]) {
    const tubeCurve = curve([
      [s * 0.48, 0.62, 0.0],
      [s * 0.96, 0.72, 0.02],
      [s * 1.42, 0.54, -0.06],
      [s * 1.56, 0.18, -0.14],
      [s * 1.38, -0.04, -0.12],
    ]);
    addPart(
      g,
      `fallopian-tube-${s}`,
      taperedTube(tubeCurve, {
        segments: 34,
        radial: 14,
        radius: (t) => 0.065 + 0.075 * Math.pow(t, 1.8),
        caps: true,
      }),
      tubeMat,
    );

    for (let f = 0; f < 5; f++) {
      const ang = (f / 5) * Math.PI * 2;
      addPart(
        g,
        `fimbria-${s}-${f}`,
        new THREE.ConeGeometry(0.032, 0.18, 8),
        tubeMat,
        [s * 1.35 + Math.cos(ang) * 0.06, -0.06 + Math.sin(ang) * 0.06, -0.12 + Math.sin(ang * 2) * 0.04],
        [0.4 * Math.sin(ang), 0, s * -0.4],
      );
    }

    addPart(g, `ovary-${s}`, new THREE.SphereGeometry(0.22, 22, 18), ovaryMat, [s * 1.15, 0.05, -0.16], [0, 0, s * 0.35], [1.2, 0.78, 0.68]);

    addPart(
      g,
      `ovarian-ligament-${s}`,
      taperedTube(
        curve([
          [s * 0.52, 0.45, -0.04],
          [s * 0.78, 0.24, -0.10],
          [s * 0.98, 0.08, -0.15],
        ]),
        { segments: 12, radial: 8, radius: () => 0.028, caps: true },
      ),
      ligMat,
    );

    addPart(
      g,
      `round-ligament-${s}`,
      taperedTube(
        curve([
          [s * 0.48, 0.52, 0.10],
          [s * 0.85, 0.25, 0.32],
          [s * 1.12, -0.25, 0.44],
        ]),
        { segments: 14, radial: 8, radius: () => 0.028, caps: true },
      ),
      ligMat,
    );
  }

  return {
    group: g,
    landmarks: {
      fundus: [0, 0.96, 0.1],
      body: [0, 0.18, 0.34],
      cervix: [0, -0.82, 0.24],
      "vaginal-canal": [0, -1.22, 0.28],
      "fallopian-tube": [1.05, 0.72, 0.08],
      fimbriae: [1.46, -0.05, -0.04],
      ovary: [-1.15, 0.06, -0.02],
      "ovarian-ligament": [0.78, 0.24, -0.06],
    },
  };
}

// ------------------------------------------------------------------ export & verify

const BUILDERS = {
  skull: buildSkull,
  spine: buildSpine,
  ribcage: buildRibcage,
  pelvis: buildPelvis,
  knee: buildKnee,
  biceps: buildBiceps,
  ear: buildEar,
  stomach: buildStomach,
  spleen: buildSpleen,
  thyroid: buildThyroid,
  uterus: buildUterus,
};

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const exporter = new GLTFExporter();
  const loader = new GLTFLoader();
  const summary = {};

  for (const [id, build] of Object.entries(BUILDERS)) {
    const { group, landmarks } = build();
    group.name = id;

    const box = new THREE.Box3().setFromObject(group);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = FIT_SIZE / Math.max(size.x, size.y, size.z, 0.001);

    const normalized = {};
    for (const [key, pt] of Object.entries(landmarks)) {
      const v = new THREE.Vector3(...pt).sub(center).multiplyScalar(scale);
      normalized[key] = [
        Math.max(-1.88, Math.min(1.88, +v.x.toFixed(2))),
        Math.max(-1.88, Math.min(1.88, +v.y.toFixed(2))),
        Math.max(-1.88, Math.min(1.88, +v.z.toFixed(2))),
      ];
    }
    summary[id] = normalized;

    const scene = new THREE.Scene();
    scene.add(group);
    const glb = await exporter.parseAsync(scene, { binary: true });
    const outPath = path.join(OUT_DIR, `${id}.glb`);
    await writeFile(outPath, Buffer.from(glb));

    const parsed = await loader.parseAsync(glb, "");
    let meshCount = 0;
    parsed.scene.traverse((child) => {
      if (child.isMesh) meshCount += 1;
    });
    console.log(`Generated ${id}.glb (${(glb.byteLength / 1024).toFixed(1)} KB, ${meshCount} meshes)`);
  }

  console.log("\nNormalized hotspot coordinates:");
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
