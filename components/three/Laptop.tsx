'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { views, type ViewState } from '@/lib/three-bridge';
import { View } from './View';
import { ClayMaterial, ViewLights } from './clay';

/**
 * Procedural soft-clay laptop (RoundedBox parts). Origin = centre of the
 * display, so the engine's zoom origin and the yaw pivot are the screen centre.
 * 1 world unit = laptop width = --lapw px; the camera reproduces a CSS
 * perspective of 900px (d = 900 / lapw).
 */
export const LAPTOP_VIEW = 1.75; // view rect = 1.75 × lapw, centred on the display

function useScreenTexture() {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);
  useEffect(() => {
    let alive = true;
    const draw = async () => {
      const family =
        getComputedStyle(document.documentElement).getPropertyValue('--font-inter').trim() ||
        'sans-serif';
      const mono =
        getComputedStyle(document.documentElement).getPropertyValue('--font-jetbrains').trim() ||
        'monospace';
      try {
        await Promise.all([
          document.fonts.load(`600 120px ${family}`),
          document.fonts.load(`500 28px ${mono}`),
        ]);
      } catch {}
      if (!alive) return;
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 640;
      const g = c.getContext('2d')!;
      g.fillStyle = '#0e1016';
      g.fillRect(0, 0, c.width, c.height);
      g.strokeStyle = 'rgba(255,255,255,0.05)';
      for (let x = 0; x <= 1024; x += 64) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, 640);
        g.stroke();
      }
      for (let y = 0; y <= 640; y += 64) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(1024, y);
        g.stroke();
      }
      g.fillStyle = '#9a9cab';
      g.font = `500 30px ${mono}`;
      g.textAlign = 'center';
      g.fillText('// 03', 512, 236);
      g.fillStyle = '#ffffff';
      g.font = `600 132px ${family}`;
      (g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = '-5px';
      g.fillText('Experience', 512, 372);
      g.fillStyle = '#4f7cff';
      g.fillRect(452, 420, 120, 6);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      setTexture(t);
    };
    draw();
    return () => {
      alive = false;
    };
  }, []);
  return texture;
}

const KEYS: [number, number][] = [];
for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) KEYS.push([c, r]);

function Keys() {
  const ref = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    KEYS.forEach(([c, r], i) => {
      o.position.set(-0.385 + c * 0.07, 0.006, 0.095 + r * 0.062);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, KEYS.length]}>
      <boxGeometry args={[0.058, 0.01, 0.05]} />
      <meshStandardMaterial color="#f3f4fd" roughness={0.6} />
    </instancedMesh>
  );
}

export function Laptop() {
  const group = useRef<THREE.Group>(null);
  const texture = useScreenTexture();

  const setup = useCallback((camera: THREE.PerspectiveCamera, v: ViewState) => {
    // CSS perspective 900px: fov from the unscaled view height, distance in laptop widths.
    const unit = v.scale; // px per world unit (lapw)
    const d = 900 / unit;
    camera.fov = (2 * Math.atan((LAPTOP_VIEW * unit) / 2 / 900) * 180) / Math.PI;
    const el = 0.2;
    camera.position.set(0, Math.sin(el) * d, Math.cos(el) * d);
    camera.lookAt(0, 0, 0);
  }, []);

  useFrame(() => {
    const v = views.get('laptop');
    if (!v || !group.current) return;
    group.current.rotation.y = v.yaw;
  });

  return (
    <View id="laptop" setup={setup}>
      <ViewLights />
      <group ref={group}>
        {/* Lid */}
        <RoundedBox args={[1, 0.66, 0.034]} radius={0.022} smoothness={4} position={[0, 0, -0.022]}>
          <ClayMaterial color="#cdd1f2" />
        </RoundedBox>
        <RoundedBox
          args={[0.955, 0.618, 0.006]}
          radius={0.016}
          smoothness={3}
          position={[0, 0, -0.003]}
        >
          <meshStandardMaterial color="#151823" roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 0.004, 0.0012]}>
          <planeGeometry args={[0.9, 0.5625]} />
          {texture ? (
            <meshBasicMaterial key="tex" map={texture} toneMapped={false} />
          ) : (
            <meshBasicMaterial key="plain" color="#0e1016" toneMapped={false} />
          )}
        </mesh>
        {/* Base, hinged under the lid and tipped toward the camera. */}
        <group position={[0, -0.335, -0.022]} rotation={[0.16, 0, 0]}>
          <RoundedBox
            args={[1, 0.036, 0.68]}
            radius={0.016}
            smoothness={4}
            position={[0, -0.018, 0.34]}
          >
            <ClayMaterial color="#cdd1f2" />
          </RoundedBox>
          <RoundedBox
            args={[0.88, 0.006, 0.27]}
            radius={0.003}
            smoothness={2}
            position={[0, 0.001, 0.188]}
          >
            <meshStandardMaterial color="#b8bdea" roughness={0.7} />
          </RoundedBox>
          <Keys />
          <RoundedBox
            args={[0.32, 0.004, 0.17]}
            radius={0.002}
            smoothness={2}
            position={[0, 0.001, 0.47]}
          >
            <ClayMaterial color="#dfe2f8" roughness={0.35} />
          </RoundedBox>
        </group>
      </group>
    </View>
  );
}
