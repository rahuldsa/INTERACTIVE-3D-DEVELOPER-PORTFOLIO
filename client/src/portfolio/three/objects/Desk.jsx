import { Box, Cylinder, RoundedBox } from "@react-three/drei";
import InteractiveObject from "./InteractiveObject.jsx";

export default function Desk({ onSelect }) {
  return (
    <group>
      <RoundedBox args={[5.2, 0.2, 2.25]} radius={0.08} smoothness={3} position={[0, 1.28, -0.05]} castShadow receiveShadow>
        <meshStandardMaterial color="#30251f" roughness={0.31} metalness={0.16} />
      </RoundedBox>
      {[[-2.25, 0.64, -0.9], [2.25, 0.64, -0.9], [-2.25, 0.64, 0.8], [2.25, 0.64, 0.8]].map((position, index) => (
        <Box key={index} args={[0.12, 1.2, 0.12]} position={position} castShadow>
          <meshStandardMaterial color="#17191e" metalness={0.65} roughness={0.3} />
        </Box>
      ))}
      <Box args={[4.65, 0.08, 0.09]} position={[0, 0.76, 0.72]} castShadow>
        <meshStandardMaterial color="#15161a" metalness={0.35} roughness={0.4} />
      </Box>
      <Box args={[1.65, 0.08, 0.75]} position={[0, 0.35, -0.2]} castShadow>
        <meshStandardMaterial color="#211d1b" roughness={0.65} />
      </Box>
      <Box args={[1.65, 0.08, 0.75]} position={[0, 0.13, -0.2]} castShadow>
        <meshStandardMaterial color="#211d1b" roughness={0.65} />
      </Box>
      <InteractiveObject panel="contact" onSelect={onSelect} position={[2.12, 1.42, 0.43]}>
        <RoundedBox args={[0.34, 0.11, 0.22]} radius={0.035} smoothness={3} castShadow>
          <meshStandardMaterial color="#bac7d0" metalness={0.8} roughness={0.24} />
        </RoundedBox>
        <Cylinder args={[0.025, 0.025, 0.08, 16]} position={[0, 0.075, 0]}>
          <meshStandardMaterial color="#58c9db" emissive="#167c91" emissiveIntensity={1.2} />
        </Cylinder>
      </InteractiveObject>
    </group>
  );
}
