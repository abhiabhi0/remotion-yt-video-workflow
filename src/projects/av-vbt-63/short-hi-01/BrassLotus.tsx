import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { svgToExtrudeGeometry } from "./svgShapes";

const petal =
  "M0 0 C-39 -49 -85 -96 -38 -187 Q-5 -247 0 -286 Q5 -247 38 -187 C85 -96 39 -49 0 0 Z";
const vein = "M0 -29 Q-41 -115 0 -210 Q41 -115 0 -29 Z";
const count = 18;

// The pivot of each pierced brass leaf is at its base. The two rows open
// in opposite directions around the same axis as the illustrated pupil.
export const BrassLotus: React.FC<{
  fold: number;
  radius: number;
  opacity: number;
}> = ({ fold, radius, opacity }) => {
  const frame = useCurrentFrame();
  const cycle = (frame * 2 * Math.PI) / 1680;
  const metal = useMemo(
    () =>
      svgToExtrudeGeometry(`${petal} ${vein}`, {
        depth: 0.08,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        curveSegments: 12,
      }),
    [],
  );
  const enamel = useMemo(
    () =>
      svgToExtrudeGeometry(vein, {
        depth: 0.055,
        bevelSize: 0.01,
        curveSegments: 12,
      }),
    [],
  );

  return (
    <AbsoluteFill style={{ opacity }}>
      <ThreeCanvas
        width={1080}
        height={1920}
        orthographic
        camera={{ zoom: 100, near: 0.1, far: 80, position: [0, 0, 25] }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.68} />
        <directionalLight
          color="#ffe2a3"
          position={[-4, 7, 5]}
          intensity={3.4}
        />
        <directionalLight
          color="#ff8748"
          position={[6, -3, 3]}
          intensity={2.2}
        />
        <group position={[0, 2.1, 0]}>
          {[0, 1].map((row) => (
            <group
              key={row}
              rotation={[
                0,
                0,
                ((row ? -1 : 1) * cycle) / 2 + (row * Math.PI) / count,
              ]}
            >
              {Array.from({ length: count }, (_, index) => (
                <group
                  key={index}
                  rotation={[0, 0, (index * Math.PI * 2) / count]}
                >
                  <group
                    position={[0, radius + row * 0.33, -row * 0.55]}
                    rotation={[
                      (row ? -1 : 1) * fold,
                      0.27 +
                        0.1 *
                          Math.sin(cycle * 4 + (index * 4 * Math.PI) / count),
                      0,
                    ]}
                    scale={row ? 1.23 : 1}
                  >
                    <mesh geometry={metal}>
                      <meshStandardMaterial
                        color={row ? "#884226" : "#ebb461"}
                        metalness={0.58}
                        roughness={0.33}
                      />
                    </mesh>
                    <mesh geometry={enamel} scale={[0.77, 0.92, 1]}>
                      <meshStandardMaterial
                        color={row ? "#0b273a" : "#8f311e"}
                        metalness={0.28}
                        roughness={0.37}
                      />
                    </mesh>
                  </group>
                </group>
              ))}
            </group>
          ))}
        </group>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
