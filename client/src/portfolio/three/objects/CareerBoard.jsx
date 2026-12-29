import { Box, RoundedBox } from "@react-three/drei";
import InteractiveObject from "./InteractiveObject.jsx";

export default function CareerBoard({ onSelect }) {
  return (
    <InteractiveObject panel="experience" onSelect={onSelect} position={[4.55, 2.5, -5.38]}>
      <RoundedBox args={[3.5, 2.65, 0.17]} radius={0.08} smoothness={3} castShadow>
        <meshStandardMaterial color="#322d2a" roughness={0.56} />
      </RoundedBox>
      <Box args={[3.28, 2.42, 0.035]} position={[0, 0, 0.103]}>
        <meshStandardMaterial color="#151a22" roughness={0.78} />
      </Box>
      <Box args={[2.75, 0.025, 0.02]} position={[0, 0.65, 0.13]}>
        <meshBasicMaterial color="#73d9cf" />
      </Box>
      <Box args={[2.2, 0.018, 0.02]} position={[-0.25, 0.3, 0.13]}>
        <meshBasicMaterial color="#8495bd" />
      </Box>
      <Box args={[2.65, 0.018, 0.02]} position={[-0.02, -0.05, 0.13]}>
        <meshBasicMaterial color="#b88cff" />
      </Box>
      <Box args={[1.85, 0.018, 0.02]} position={[-0.42, -0.42, 0.13]}>
        <meshBasicMaterial color="#73d9cf" />
      </Box>
      <Box args={[2.4, 0.018, 0.02]} position={[0.1, -0.78, 0.13]}>
        <meshBasicMaterial color="#8495bd" />
      </Box>
      <pointLight position={[0, 0, 0.5]} intensity={0.45} color="#6fcbd9" distance={3} />
    </InteractiveObject>
  );
}
