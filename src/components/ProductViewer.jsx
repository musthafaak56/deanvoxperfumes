import { Box, Environment, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React from "react";
// import MacbookModel14 from "./models/Macbook-14";
import Pac_man_pixels from "./models/Pac_man_pixels";
import Porsche_911_930_turbo_1975 from "./models/Porsche_911_930_turbo_1975";
// import useMacbookStore from '../store'

const ProductViewer = () => {
  // const {
  //     // color,
  //     // scale,
  //     // setColor,
  //     // setScale,
  // } = useMacbookStore();
  return (
    <section id="product-viewer" className="relative w-full h-full">
      <Canvas
        id="canvas"
        camera={{ position: [0, 2, 5], fov: 50, near: 0.1, far: 1000 }}
      >
        <ambientLight intensity={1} />
        {/* <MacbookModel14 position={[0, 0, 0]} scale={0.08} /> */}
        <Pac_man_pixels position={[0, 0, 0]} scale={0.08} />

        {/* <Box position={[-1.2, 0, 0]} color={"#000"} />
        <Box position={[1.2, 0, 0]} />
        <Box position={[4.2, 0, 0]} /> */}

        <OrbitControls enableZoom={false} enablePan={true} />
      </Canvas>

      <div className="controls">
        <p>Macbook Air 14" Space Black</p>
        <div className="size-control">
          <p>14"</p>
        </div>
      </div>
    </section>
  );
};

export default ProductViewer;
