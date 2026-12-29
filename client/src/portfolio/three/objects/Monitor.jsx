import { Box, RoundedBox } from "@react-three/drei";
import InteractiveObject from "./InteractiveObject.jsx";

export default function Monitor({ onSelect }) {
  return (
    <InteractiveObject panel="projects" onSelect={onSelect} position={[0, 1.4, -1.05]}>
      <RoundedBox args={[2.75, 1.68, 0.13]} radius={0.08} smoothness={4} position={[0, 0.72, 0]} castShadow>
        <meshStandardMaterial color="#11141a" metalness={0.7} roughness={0.24} />
      </RoundedBox>
      <RoundedBox args={[2.56, 1.48, 0.025]} radius={0.04} smoothness={3} position={[0, 0.72, 0.074]}>
        <meshBasicMaterial color="#111a28" />
      </RoundedBox>
      <mesh position={[0, 0.72, 0.093]}>
        <planeGeometry args={[2.48, 1.4]} />
        <meshBasicMaterial color="#101a2b" />
      </mesh>
      <Box args={[1.96, 0.018, 0.015]} position={[-0.13, 1.17, 0.108]}>
        <meshBasicMaterial color="#6e75ff" />
      </Box>
      <Box args={[1.25, 0.014, 0.015]} position={[-0.48, 1.05, 0.108]}>
        <meshBasicMaterial color="#66d5d0" />
      </Box>
      <Box args={[1.68, 0.014, 0.015]} position={[-0.26, 0.93, 0.108]}>
        <meshBasicMaterial color="#7d94b7" />
      </Box>
      <Box args={[0.88, 0.014, 0.015]} position={[-0.66, 0.81, 0.108]}>
        <meshBasicMaterial color="#bd8cff" />
      </Box>
      <Box args={[1.4, 0.014, 0.015]} position={[-0.4, 0.69, 0.108]}>
        <meshBasicMaterial color="#66d5d0" />
      </Box>
      <Box args={[1.15, 0.014, 0.015]} position={[-0.52, 0.57, 0.108]}>
        <meshBasicMaterial color="#7d94b7" />
      </Box>
      <RoundedBox args={[0.12, 0.48, 0.11]} radius={0.025} smoothness={3} position={[0, -0.32, 0]} castShadow>
        <meshStandardMaterial color="#272a32" metalness={0.65} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[0.84, 0.08, 0.42]} radius={0.03} smoothness={3} position={[0, -0.57, 0.01]} castShadow>
        <meshStandardMaterial color="#252832" metalness={0.7} roughness={0.3} />
      </RoundedBox>
      <pointLight position={[0, 0.72, 0.22]} intensity={0.38} color="#7186ff" distance={2.8} />
    </InteractiveObject>
  );
}
