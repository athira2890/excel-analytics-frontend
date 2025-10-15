// src/components/ThreeDBarChart.jsx
import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

function Bars({ labels, values, spacing = 1.2, colorFn }) {
  const groupRef = useRef();
  useFrame((state, delta) => {
    // slow auto-rotation
    groupRef.current.rotation.y += 0.25 * delta;
  });

  const max = Math.max(...values, 1);
  return (
    <group ref={groupRef} position={[-(labels.length - 1) * spacing / 2, 0, 0]}>
      {values.map((v, i) => {
        const height = (v / max) * 4 + 0.05; // normalized height
        const x = i * spacing;
        const y = height / 2;
        const z = 0;
        const color = colorFn ? colorFn(i) : `hsl(${(i * 40) % 360}, 70%, 50%)`;

        return (
          <group key={i} position={[x, y, z]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.9, height, 0.9]} />
              <meshStandardMaterial color={color} metalness={0.2} roughness={0.6} />
            </mesh>

            {/* label below each bar */}
            <Html position={[0, -0.35, 0]} center>
              <div style={{ fontSize: 12, whiteSpace: "nowrap", transform: "translateX(-50%)" }}>
                {labels[i]}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export default function ThreeDBarChart({ labels = [], values = [] }) {
  const safeLabels = labels.slice(0, 50); // avoid extremely many objects
  const safeValues = values.slice(0, 50);

  const colorFn = (i) => {
    return `hsl(${(i * 32) % 360}, 65%, 55%)`;
  };

  // quick bounds so camera frames nicely
  const width = Math.max(6, safeLabels.length * 1.2);

  return (
    <div style={{ width: "100%", height: 420 }}>
      <Canvas shadows camera={{ position: [0, 5, width], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 5]} intensity={0.9} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.3} />

        <Bars labels={safeLabels} values={safeValues} colorFn={colorFn} />

        {/* ground plane */}
        <mesh rotation-x={-Math.PI / 2} position={[0, -0.001, 0]}>
          <planeGeometry args={[50, 50]} />
          <meshStandardMaterial color={"#fafafa"} />
        </mesh>

        <OrbitControls enablePan enableZoom enableRotate />
      </Canvas>
    </div>
  );
}
