import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";

export default function InteractiveObject({ panel, itemId, onSelect, position, children }) {
  const groupRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const scale = hovered ? 1.025 : 1;
    groupRef.current.scale.setScalar(
      MathUtils.damp(groupRef.current.scale.x, scale, 12, delta),
    );
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(panel, itemId);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {children}
    </group>
  );
}
