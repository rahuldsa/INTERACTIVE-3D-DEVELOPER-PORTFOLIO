export default function Lighting({ mobile }) {
  return (
    <>
      <ambientLight intensity={0.45} color="#c6d1ed" />
      <hemisphereLight intensity={0.55} color="#e1e6ff" groundColor="#17141d" />
      <directionalLight
        position={[3, 8, 5]}
        intensity={mobile ? 1.3 : 2}
        color="#fff0d6"
        castShadow={!mobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <pointLight position={[-5.5, 3.2, -3]} intensity={3.5} color="#756dff" distance={8} />
      <pointLight position={[5, 3.8, -4]} intensity={3} color="#55c8e8" distance={8} />
      <pointLight position={[0, 5.7, 1]} intensity={1.6} color="#f0a86a" distance={9} />
    </>
  );
}
