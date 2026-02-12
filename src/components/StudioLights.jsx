import { Environment, Lightformer } from "@react-three/drei";
import React from "react";

const StudioLights = () => {
  return (
    <group name="lights">
      <Environment resolution={512}>
        <group>
          <Lightformer
            form="rect"
            intensity={10}
            // rotation-x={Math.PI / 2}
            rotation-y={Math.PI / 2}
            position={[-10, 5, -5]}
            scale={10}
          />
          <Lightformer
            form="rect"
            intensity={10}
            // rotation-x={Math.PI / 2}
            rotation-y={Math.PI / 2}
            position={[10, 0, 1]}
            scale={10}
          />
        </group>
      </Environment>
      <spotLight
        position={[-2, 10, 5]}
        angle={0.15}
        decay={0}
        castShadow
        intensity={Math.PI * 0.2}
      />
      <spotLight
        position={[0, -25, 10]}
        angle={0.15}
        decay={0}
        castShadow
        intensity={Math.PI * 0.2}
      />
      <spotLight
        position={[0, 15, 5]}
        angle={0.15}
        decay={0.1}
        castShadow
        intensity={Math.PI * 1}
      />
    </group>
  );
};

export default StudioLights;
