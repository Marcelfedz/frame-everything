// CI smoke test for git scenes: three.js through the import map, the gitkit module graph (postprocessing addons),
// WebGL in a real browser (software GL in CI: --cpu) and a word cue. No repo, audio or network.
// Run: bin/frame stills tests/smoke-git smoke --stills 3 --cpu
import * as THREE from 'three';
import { ease } from '/engine/gitkit.js';
import { W, H } from '/engine/runtime.js';

let R, scene, cam, box;

export default {
  async setup() {
    R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    R.setSize(W, H, false);
    scene = new THREE.Scene();
    scene.background = new THREE.Color('#14161a');
    cam = new THREE.PerspectiveCamera(35, W / H, 0.1, 100);
    cam.position.set(0, 1.2, 6);
    cam.lookAt(0, 0, 0);
    box = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), new THREE.MeshStandardMaterial({ color: '#3ddc84', roughness: 0.35 }));
    scene.add(box, new THREE.AmbientLight('#ffffff', 0.4));
    const key = new THREE.DirectionalLight('#ffffff', 2.2);
    key.position.set(3, 4, 5);
    scene.add(key);
  },
  draw(ctx, t, env) {
    const s = env.timing.sentences[0];
    const up = ease.out((t - s.words[0].start) / 1.2);
    box.rotation.set(0.5 * up, t * 0.8, 0);
    box.position.y = -0.6 + 0.6 * up;
    R.render(scene, cam);
    ctx.drawImage(R.domElement, 0, 0, W, H);
  },
};
