import { Box, Cylinder, Sparkles } from "@react-three/drei";
import { Bookshelf, CareerBoard, Desk, Monitor, PersonalObjects } from "./objects/index.js";

function WindowWall() {
  const skyline = [
    [-3.6, 1.15, 0.55, 2.3],
    [-2.8, 1.7, 0.6, 3.4],
    [-1.8, 1.05, 0.75, 2.1],
    [-0.85, 1.6, 0.6, 3.2],
    [0.1, 1.1, 0.8, 2.2],
    [1.05, 1.8, 0.7, 3.6],
    [2.1, 1.25, 0.7, 2.5],
    [3.15, 1.55, 0.85, 3.1],
  ];

  return (
    <group>
      <Box args={[5.2, 8, 0.28]} position={[-6.3, 4, -6.2]} receiveShadow>
        <meshStandardMaterial color="#171b23" roughness={0.88} />
      </Box>
      <Box args={[5.2, 8, 0.28]} position={[6.3, 4, -6.2]} receiveShadow>
        <meshStandardMaterial color="#171b23" roughness={0.88} />
      </Box>
      <Box args={[2.8, 2.25, 0.28]} position={[0, 6.87, -6.2]}>
        <meshStandardMaterial color="#171b23" roughness={0.88} />
      </Box>
      <Box args={[2.8, 2.1, 0.28]} position={[0, 1.05, -6.2]}>
        <meshStandardMaterial color="#171b23" roughness={0.88} />
      </Box>
      <mesh position={[0, 4.55, -6.28]}>
        <planeGeometry args={[7.2, 3.65]} />
        <meshBasicMaterial color="#17253a" />
      </mesh>
      <mesh position={[0, 4.55, -6.24]}>
        <planeGeometry args={[7.05, 3.5]} />
        <meshBasicMaterial color="#4d7290" transparent opacity={0.18} />
      </mesh>
      {skyline.map(([x, width, depth, height], index) => (
        <group key={index} position={[x, 2.72, -6.42]}>
          <Box args={[width, height, depth]} position={[0, height / 2, 0]}>
            <meshBasicMaterial color={index % 2 ? "#29435b" : "#1d3148"} />
          </Box>
          {Array.from({ length: Math.floor(height * 2) }, (_, lightIndex) => (
            <Box
              key={lightIndex}
              args={[0.035, 0.05, 0.015]}
              position={[
                (lightIndex % 3 - 1) * width * 0.24,
                0.35 + Math.floor(lightIndex / 3) * 0.27,
                depth / 2 + 0.012,
              ]}
            >
              <meshBasicMaterial color={lightIndex % 2 ? "#efa86c" : "#7c9dc7"} />
            </Box>
          ))}
        </group>
      ))}
      <Box args={[0.12, 3.8, 0.12]} position={[-3.63, 4.55, -6.05]}>
        <meshStandardMaterial color="#a17e60" metalness={0.65} roughness={0.32} />
      </Box>
      <Box args={[0.12, 3.8, 0.12]} position={[3.63, 4.55, -6.05]}>
        <meshStandardMaterial color="#a17e60" metalness={0.65} roughness={0.32} />
      </Box>
      <Box args={[7.35, 0.12, 0.12]} position={[0, 2.72, -6.05]}>
        <meshStandardMaterial color="#a17e60" metalness={0.65} roughness={0.32} />
      </Box>
      <Box args={[7.35, 0.12, 0.12]} position={[0, 6.38, -6.05]}>
        <meshStandardMaterial color="#a17e60" metalness={0.65} roughness={0.32} />
      </Box>
      <Box args={[0.07, 3.62, 0.08]} position={[0, 4.55, -6.04]}>
        <meshStandardMaterial color="#a17e60" metalness={0.65} roughness={0.32} />
      </Box>
      <pointLight position={[0, 4.5, -4.9]} intensity={1.8} color="#6e9ecc" distance={7} />
    </group>
  );
}

function DeskChair() {
  return (
    <group position={[0, 0, 2.6]}>
      <Cylinder args={[0.48, 0.52, 0.2, 32]} position={[0, 0.58, 0]} castShadow>
        <meshStandardMaterial color="#20242c" roughness={0.72} />
      </Cylinder>
      <Box args={[0.72, 0.9, 0.18]} position={[0, 1.16, -0.3]} rotation={[-0.1, 0, 0]} castShadow>
        <meshStandardMaterial color="#252a33" roughness={0.73} />
      </Box>
      <Box args={[0.11, 0.48, 0.56]} position={[-0.52, 0.94, 0]} castShadow>
        <meshStandardMaterial color="#11151b" metalness={0.45} roughness={0.36} />
      </Box>
      <Box args={[0.11, 0.48, 0.56]} position={[0.52, 0.94, 0]} castShadow>
        <meshStandardMaterial color="#11151b" metalness={0.45} roughness={0.36} />
      </Box>
      <Cylinder args={[0.12, 0.12, 0.55, 20]} position={[0, 0.22, 0]} castShadow>
        <meshStandardMaterial color="#3c444f" metalness={0.78} roughness={0.25} />
      </Cylinder>
      <Cylinder args={[0.65, 0.65, 0.08, 5]} position={[0, -0.02, 0]} rotation={[0, Math.PI / 5, 0]} castShadow>
        <meshStandardMaterial color="#222832" metalness={0.72} roughness={0.28} />
      </Cylinder>
    </group>
  );
}

function Plant({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <Cylinder args={[0.2, 0.29, 0.56, 20]} position={[0, 0.28, 0]} castShadow>
        <meshStandardMaterial color="#8f6550" roughness={0.72} />
      </Cylinder>
      <Cylinder args={[0.22, 0.22, 0.03, 20]} position={[0, 0.58, 0]}>
        <meshStandardMaterial color="#332923" roughness={0.95} />
      </Cylinder>
      {[
        [0.34, 0.95, 0],
        [-0.28, 1.12, 0.08],
        [0.08, 1.3, -0.12],
        [-0.16, 0.91, -0.18],
        [0.24, 1.43, 0.12],
      ].map((leafPosition, index) => (
        <mesh key={index} position={leafPosition} rotation={[0.25 * index, 0, (index - 2) * 0.18]} castShadow>
          <sphereGeometry args={[0.16, 12, 10]} />
          <meshStandardMaterial color={index % 2 ? "#527f68" : "#6f9a72"} roughness={0.8} />
        </mesh>
      ))}
      <Cylinder args={[0.025, 0.045, 0.75, 8]} position={[0, 0.86, 0]}>
        <meshStandardMaterial color="#526f56" roughness={0.9} />
      </Cylinder>
    </group>
  );
}

export default function OfficeEnvironment({ onSelect }) {
  return (
    <>
      <color attach="background" args={["#090d14"]} />
      <fog attach="fog" args={["#090d14", 17, 33]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[18, 15]} />
        <meshStandardMaterial color="#171a20" roughness={0.32} metalness={0.26} />
      </mesh>
      <gridHelper args={[18, 36, "#25303d", "#202630"]} position={[0, -0.035, 0]} />
      <Box args={[0.32, 8, 12.9]} position={[-8.9, 4, 0]} receiveShadow>
        <meshStandardMaterial color="#1b1d24" roughness={0.9} />
      </Box>
      <WindowWall />

      <Box args={[6.2, 0.06, 3.5]} position={[0, 0.015, 0.25]} receiveShadow>
        <meshStandardMaterial color="#202127" roughness={0.93} />
      </Box>
      <Desk onSelect={onSelect} />
      <Monitor onSelect={onSelect} />
      <DeskChair />
      <Bookshelf onSelect={onSelect} />
      <CareerBoard onSelect={onSelect} />
      <PersonalObjects onSelect={onSelect} />

      <group position={[-6.7, 0, 2.7]}>
        <Plant position={[0, 0, 0]} scale={1.4} />
      </group>
      <group position={[6.5, 0, -1.9]}>
        <Plant position={[0, 0, 0]} scale={0.9} />
      </group>
      <Box args={[1.15, 0.08, 0.82]} position={[-6.7, 0.05, 2.7]}>
        <meshStandardMaterial color="#282c32" roughness={0.55} />
      </Box>

      <Box args={[4.5, 0.08, 0.12]} position={[0, 7.15, -3.1]}>
        <meshStandardMaterial color="#222733" metalness={0.7} roughness={0.3} />
      </Box>
      <Box args={[3.2, 0.025, 0.09]} position={[0, 7.08, -3.1]}>
        <meshBasicMaterial color="#5e73de" />
      </Box>
      <pointLight position={[0, 6.5, -2.7]} intensity={1.25} color="#7181ff" distance={8} />
      <Sparkles count={42} scale={[15, 6, 12]} size={1.2} speed={0.14} opacity={0.38} color="#9cb8dc" />
    </>
  );
}
