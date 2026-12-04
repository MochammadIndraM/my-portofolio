'use client';

import { useCallback, useMemo, useRef, type ReactNode } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { views, type ViewState } from '@/lib/three-bridge';
import { View } from './View';
import { ClayMaterial, ViewLights } from './clay';

/** View rect = slot × 1.6 (30% padding each side); camera frames a ~1-unit object. */
const FRAME = 1.6;

function Spinner({
  id,
  tilt = 0.35,
  children,
}: {
  id: string;
  tilt?: number;
  children: ReactNode;
}) {
  const group = useRef<THREE.Group>(null);
  const setup = useCallback((camera: THREE.PerspectiveCamera) => {
    camera.fov = 30;
    camera.position.set(0, 0, FRAME / 2 / Math.tan((15 * Math.PI) / 180));
    camera.lookAt(0, 0, 0);
  }, []);
  useFrame(() => {
    const v: ViewState | undefined = views.get(id);
    const g = group.current;
    if (!v || !g) return;
    const s = Math.max(0.0001, v.scale);
    g.scale.setScalar(s);
    g.rotation.set(tilt, v.yaw, v.roll);
  });
  return (
    <View id={id} setup={setup}>
      <ViewLights />
      <group ref={group}>{children}</group>
    </View>
  );
}

function Keycap() {
  return (
    <group rotation={[0.55, 0.35, 0]}>
      <RoundedBox args={[0.92, 0.5, 0.92]} radius={0.14} smoothness={5}>
        <ClayMaterial color="#f3bca4" />
      </RoundedBox>
      <RoundedBox
        args={[0.72, 0.14, 0.72]}
        radius={0.06}
        smoothness={4}
        position={[0, 0.26, -0.03]}
      >
        <ClayMaterial color="#f8d6c6" roughness={0.4} />
      </RoundedBox>
    </group>
  );
}

function Pearl({ color = '#f6efe8', r = 0.46 }: { color?: string; r?: number }) {
  return (
    <mesh>
      <sphereGeometry args={[r, 48, 32]} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.18}
        clearcoat={1}
        clearcoatRoughness={0.1}
        iridescence={0.8}
        iridescenceIOR={1.3}
        sheen={0.6}
        sheenColor="#fff4ea"
      />
    </mesh>
  );
}

function Ball() {
  return (
    <mesh>
      <sphereGeometry args={[0.42, 40, 28]} />
      <ClayMaterial color="#a8dccb" roughness={0.42} />
    </mesh>
  );
}

function Cursor() {
  const geometry = useMemo(() => {
    const s = new THREE.Shape();
    const pts: [number, number][] = [
      [0, 0],
      [0, -0.72],
      [0.19, -0.56],
      [0.31, -0.82],
      [0.44, -0.76],
      [0.32, -0.5],
      [0.56, -0.5],
    ];
    s.moveTo(...pts[0]);
    pts.slice(1).forEach((p) => s.lineTo(...p));
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 5,
    });
    g.center();
    return g;
  }, []);
  return (
    <mesh geometry={geometry} rotation={[0, 0, 0.12]}>
      <ClayMaterial color="#bab6e0" />
    </mesh>
  );
}

function Braces() {
  const geometry = useMemo(() => {
    const pts = [
      [0.12, 0.5],
      [-0.02, 0.44],
      [0.02, 0.18],
      [-0.06, 0.04],
      [-0.14, 0],
      [-0.06, -0.04],
      [0.02, -0.18],
      [-0.02, -0.44],
      [0.12, -0.5],
    ].map(([x, y]) => new THREE.Vector3(x, y, 0));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 96, 0.075, 16, false);
  }, []);
  return (
    <group>
      <mesh geometry={geometry} position={[-0.22, 0, 0]}>
        <ClayMaterial color="#f2e08a" />
      </mesh>
      <mesh geometry={geometry} position={[0.22, 0, 0]} rotation={[0, Math.PI, 0]}>
        <ClayMaterial color="#f2e08a" />
      </mesh>
    </group>
  );
}

export function ManifestoObjects() {
  return (
    <>
      <Spinner id="mf-keycap">
        <Keycap />
      </Spinner>
      <Spinner id="mf-pearl" tilt={0}>
        <Pearl />
      </Spinner>
      <Spinner id="mf-cursor" tilt={0.15}>
        <Cursor />
      </Spinner>
      <Spinner id="mf-ball" tilt={0}>
        <Ball />
      </Spinner>
      <Spinner id="mf-braces" tilt={0.1}>
        <Braces />
      </Spinner>
    </>
  );
}
