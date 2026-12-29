import { Box } from "@react-three/drei";
import { skillGroups } from "../../../data/skills.js";
import InteractiveObject from "./InteractiveObject.jsx";

const bookColors = ["#7885d8", "#c18163", "#6aa89a", "#d0ad67", "#8872b6", "#7190a3"];

export default function Bookshelf({ onSelect }) {
  return (
    <group position={[-5.6, 0, -3.6]}>
      <Box args={[2.45, 3.9, 0.42]} position={[0, 2.02, -0.14]} castShadow>
        <meshStandardMaterial color="#282321" roughness={0.72} />
      </Box>
      {[0.25, 1.48, 2.72, 3.96].map((height, index) => (
        <Box key={height} args={[2.55, 0.12, 0.78]} position={[0, height, 0.13]} castShadow receiveShadow>
          <meshStandardMaterial color={index === 0 ? "#352a25" : "#49372e"} roughness={0.48} />
        </Box>
      ))}
      <Box args={[0.12, 3.9, 0.8]} position={[-1.28, 2.02, 0.13]} castShadow>
        <meshStandardMaterial color="#49372e" roughness={0.5} />
      </Box>
      <Box args={[0.12, 3.9, 0.8]} position={[1.28, 2.02, 0.13]} castShadow>
        <meshStandardMaterial color="#49372e" roughness={0.5} />
      </Box>
      {skillGroups.map((skill, index) => {
        const row = Math.floor(index / 3);
        const column = index % 3;
        const height = row === 0 ? 0.87 : 2.12;
        const x = -0.85 + column * 0.72;
        const bookHeight = 0.58 + ((index * 7) % 4) * 0.12;
        return (
          <InteractiveObject
            key={skill.id}
            panel="skills"
            itemId={skill.id}
            onSelect={(panel, itemId) => onSelect(panel, itemId)}
            position={[x, height + bookHeight / 2, 0.42]}
          >
            <Box args={[0.5, bookHeight, 0.27]} castShadow>
              <meshStandardMaterial color={bookColors[index]} roughness={0.55} />
            </Box>
            <Box args={[0.32, 0.025, 0.015]} position={[0, 0.08, 0.145]}>
              <meshBasicMaterial color="#f0dfc7" />
            </Box>
          </InteractiveObject>
        );
      })}
      <Box args={[0.72, 0.28, 0.48]} position={[0.72, 0.52, 0.2]} castShadow>
        <meshStandardMaterial color="#15191b" metalness={0.7} roughness={0.24} />
      </Box>
      <pointLight position={[0, 3.55, 0.6]} intensity={0.5} color="#f1bc86" distance={3} />
    </group>
  );
}
