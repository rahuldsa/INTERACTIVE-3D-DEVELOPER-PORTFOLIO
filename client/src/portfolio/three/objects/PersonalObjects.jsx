import { Box, Cylinder, RoundedBox, Torus } from "@react-three/drei";
import InteractiveObject from "./InteractiveObject.jsx";

export default function PersonalObjects({ onSelect }) {
  return (
    <>
      <InteractiveObject panel="personal" itemId="coffee" onSelect={onSelect} position={[-1.72, 1.41, 0.22]}>
        <Cylinder args={[0.16, 0.19, 0.34, 24]} position={[0, 0.17, 0]} castShadow>
          <meshStandardMaterial color="#dad4c8" roughness={0.26} />
        </Cylinder>
        <Torus args={[0.105, 0.026, 8, 20]} position={[0.17, 0.19, 0]} rotation={[0, Math.PI / 2, 0]}>
          <meshStandardMaterial color="#c4bcb0" roughness={0.3} />
        </Torus>
        <Cylinder args={[0.15, 0.15, 0.018, 24]} position={[0, 0.35, 0]}>
          <meshStandardMaterial color="#382d29" roughness={0.18} />
        </Cylinder>
      </InteractiveObject>

      <InteractiveObject panel="personal" itemId="headphones" onSelect={onSelect} position={[1.5, 1.4, 0.05]}>
        <Torus args={[0.29, 0.055, 12, 40, Math.PI]} position={[0, 0.34, 0]} rotation={[0, 0, Math.PI]}>
          <meshStandardMaterial color="#202630" metalness={0.75} roughness={0.22} />
        </Torus>
        <RoundedBox args={[0.14, 0.3, 0.18]} radius={0.04} smoothness={4} position={[-0.28, 0.12, 0]} castShadow>
          <meshStandardMaterial color="#242a32" metalness={0.6} roughness={0.26} />
        </RoundedBox>
        <RoundedBox args={[0.14, 0.3, 0.18]} radius={0.04} smoothness={4} position={[0.28, 0.12, 0]} castShadow>
          <meshStandardMaterial color="#242a32" metalness={0.6} roughness={0.26} />
        </RoundedBox>
      </InteractiveObject>

      <InteractiveObject panel="personal" itemId="notebook" onSelect={onSelect} position={[2.0, 1.4, 0.42]}>
        <RoundedBox args={[0.63, 0.08, 0.84]} radius={0.035} smoothness={3} rotation={[0, -0.16, 0]} castShadow>
          <meshStandardMaterial color="#9b745c" roughness={0.72} />
        </RoundedBox>
        <Box args={[0.51, 0.012, 0.7]} position={[0, 0.049, 0]} rotation={[0, -0.16, 0]}>
          <meshStandardMaterial color="#eee5d5" roughness={0.8} />
        </Box>
      </InteractiveObject>

      <InteractiveObject panel="personal" itemId="laptop" onSelect={onSelect} position={[-0.6, 1.4, 0.32]}>
        <RoundedBox args={[0.9, 0.06, 0.62]} radius={0.025} smoothness={3} position={[0, 0.035, 0]} castShadow>
          <meshStandardMaterial color="#5e6876" metalness={0.8} roughness={0.24} />
        </RoundedBox>
        <Box args={[0.86, 0.018, 0.58]} position={[0, 0.072, 0]}>
          <meshStandardMaterial color="#1c2430" metalness={0.5} roughness={0.35} />
        </Box>
        <Box args={[0.82, 0.46, 0.035]} position={[0, 0.31, -0.28]} rotation={[-0.18, 0, 0]} castShadow>
          <meshStandardMaterial color="#252b36" metalness={0.72} roughness={0.26} />
        </Box>
        <Box args={[0.74, 0.38, 0.012]} position={[0, 0.31, -0.253]} rotation={[-0.18, 0, 0]}>
          <meshBasicMaterial color="#213345" />
        </Box>
        <pointLight position={[0, 0.35, -0.18]} intensity={0.15} color="#65d2e1" distance={1} />
      </InteractiveObject>
    </>
  );
}
