'use client';

import { useLayoutEffect, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import { createPortal } from '@react-three/fiber';
import type { ViewState } from '@/lib/three-bridge';

/** A 3D object's own scene + camera, drawn by the multi-view renderer into its engine-computed rect. */
export type CameraSetup = (camera: THREE.PerspectiveCamera, v: ViewState) => void;
export interface Entry {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  setup: CameraSetup;
}
export const registry = new Map<string, Entry>();

export function View({
  id,
  setup,
  children,
}: {
  id: string;
  setup: CameraSetup;
  children: ReactNode;
}) {
  const [scene] = useState(() => new THREE.Scene());
  const [camera] = useState(() => new THREE.PerspectiveCamera(30, 1, 0.01, 100));
  useLayoutEffect(() => {
    registry.set(id, { scene, camera, setup });
    return () => {
      registry.delete(id);
    };
  }, [id, scene, camera, setup]);
  return createPortal(children, scene, { camera });
}
