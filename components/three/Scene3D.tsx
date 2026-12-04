'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, advance, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { setRenderer, views } from '@/lib/three-bridge';
import { registry } from './View';
import { Laptop } from './Laptop';
import { ManifestoObjects } from './ManifestoObjects';

/**
 * One global, fixed, transparent WebGL canvas for every 3D object.
 * frameloop="never": the motion engine calls advance() inside its own rAF loop,
 * so 3D and DOM move in the same frame. Each object lives in its own scene
 * ("view") and is drawn into the rect the engine computed for it — no
 * getBoundingClientRect per frame (unlike drei <View>).
 */

function MultiViewRenderer() {
  const dimRef = useRef<{
    scene: THREE.Scene;
    mat: THREE.MeshBasicMaterial;
    camera: THREE.OrthographicCamera;
  } | null>(null);
  useFrame((state) => {
    const { gl, size, scene: defaultScene } = state;
    if (!dimRef.current) {
      const scene = new THREE.Scene();
      const mat = new THREE.MeshBasicMaterial({
        color: '#0e1016',
        transparent: true,
        depthTest: false,
      });
      scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
      dimRef.current = { scene, mat, camera: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1) };
    }
    const dim = dimRef.current;
    gl.autoClear = false;
    gl.setScissorTest(false);
    gl.setClearColor(0x000000, 0);
    gl.clear(true, true, true);
    const W = size.width;
    const H = size.height;
    for (const [id, entry] of registry) {
      const v = views.get(id);
      if (!v || !v.visible) continue;
      const r = v.rect;
      let x0 = Math.max(0, r.x);
      let y0 = Math.max(0, r.y);
      let x1 = Math.min(W, r.x + r.w);
      let y1 = Math.min(H, r.y + r.h);
      if (v.clip) {
        x0 = Math.max(x0, v.clip.x);
        y0 = Math.max(y0, v.clip.y);
        x1 = Math.min(x1, v.clip.x + v.clip.w);
        y1 = Math.min(y1, v.clip.y + v.clip.h);
      }
      if (x1 - x0 < 1 || y1 - y0 < 1) continue;
      entry.scene.environment = defaultScene.environment;
      entry.setup(entry.camera, v);
      entry.camera.aspect = r.w / r.h;
      entry.camera.setViewOffset(r.w, r.h, x0 - r.x, y0 - r.y, x1 - x0, y1 - y0);
      entry.camera.updateProjectionMatrix();
      gl.setViewport(x0, H - y1, x1 - x0, y1 - y0);
      gl.setScissor(x0, H - y1, x1 - x0, y1 - y0);
      gl.setScissorTest(true);
      gl.clear(false, true, false);
      gl.render(entry.scene, entry.camera);
      if (v.dim > 0.001) {
        dim.mat.opacity = v.dim;
        gl.render(dim.scene, dim.camera);
      }
    }
    gl.setScissorTest(false);
  }, 1);
  return null;
}

function Studio() {
  return (
    <Environment resolution={128} frames={1}>
      <Lightformer
        form="rect"
        intensity={2.2}
        position={[0, 5, 3]}
        scale={[10, 3, 1]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={1.4}
        color="#ffe5d6"
        position={[-6, 1, 3]}
        scale={[3, 7, 1]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={1.4}
        color="#dce7ff"
        position={[6, 1, 3]}
        scale={[3, 7, 1]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="circle"
        intensity={0.8}
        position={[0, -4, 4]}
        scale={5}
        target={[0, 0, 0]}
      />
    </Environment>
  );
}

function RegisterRenderer() {
  useEffect(() => {
    setRenderer((now) => advance(now));
    return () => setRenderer(null);
  }, []);
  return null;
}

export default function Scene3D({ mobile }: { mobile: boolean }) {
  return (
    <Canvas
      className="scene3d"
      frameloop="never"
      dpr={mobile ? 1 : [1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      events={undefined}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 30 }}
      aria-hidden="true"
    >
      <Studio />
      <MultiViewRenderer />
      <RegisterRenderer />
      <Laptop />
      <ManifestoObjects />
    </Canvas>
  );
}
