'use client';

/** Shared soft-clay look: clearcoat, soft roughness, gentle key + fill light per view. */
export function ClayMaterial({ color, roughness = 0.5 }: { color: string; roughness?: number }) {
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={roughness}
      metalness={0}
      clearcoat={1}
      clearcoatRoughness={0.28}
      sheen={0.4}
      sheenColor="#ffffff"
    />
  );
}

export function ViewLights() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 4]} intensity={1.3} />
      <directionalLight position={[-4, 2, 2]} intensity={0.35} color="#dfe6ff" />
    </>
  );
}
