import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import gsap from "gsap";

const defaultView = {
  position: [9.5, 6.7, 11.5],
  target: [0, 1.4, -0.5],
};

const focusViews = {
  about: { position: [7, 4.7, 7.5], target: [0, 1.7, 0] },
  projects: { position: [0.2, 3.2, 4.7], target: [0, 2.2, -0.85] },
  skills: { position: [-2.4, 3.8, 2.7], target: [-5.2, 2.1, -3.1] },
  experience: { position: [3.7, 3.6, 2.7], target: [4.6, 2.7, -4.8] },
  contact: { position: [3.7, 3.7, 4.7], target: [1.8, 1.5, 0.1] },
  personal: { position: [2.4, 3.3, 4.6], target: [0.8, 1.5, 0.2] },
};

export default function CameraController({ controlsRef, focusId, reducedMotion }) {
  const { camera } = useThree();

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return undefined;

    const view = focusViews[focusId] || defaultView;
    const duration = reducedMotion ? 0.15 : 1.15;
    const positionTween = gsap.to(camera.position, {
      x: view.position[0],
      y: view.position[1],
      z: view.position[2],
      duration,
      ease: "power3.inOut",
      onUpdate: () => controls.update(),
    });
    const targetTween = gsap.to(controls.target, {
      x: view.target[0],
      y: view.target[1],
      z: view.target[2],
      duration,
      ease: "power3.inOut",
      onUpdate: () => controls.update(),
    });

    return () => {
      positionTween.kill();
      targetTween.kill();
    };
  }, [camera, controlsRef, focusId, reducedMotion]);

  return null;
}
