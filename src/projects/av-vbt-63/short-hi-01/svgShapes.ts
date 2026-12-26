import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

export interface SvgExtrudeOptions {
  /** Extrusion depth in Three.js world units. */
  readonly depth: number;
  readonly bevelEnabled?: boolean;
  readonly bevelThickness?: number;
  readonly bevelSize?: number;
  readonly bevelSegments?: number;
  readonly curveSegments?: number;
  /** World units per SVG px (default 0.01 -> 100 SVG px = 1 world unit). */
  readonly scale?: number;
  /** SVG reference origin subtracted before scaling. */
  readonly origin?: readonly [number, number];
  /** Fill rule for nested cutouts (default 'evenodd'). */
  readonly fillRule?: "evenodd" | "nonzero";
}

const loader = new SVGLoader();

/**
 * Ensures closed 2D ring/contour orientation after flipping SVG Y-down to Three.js Y-up:
 * outer shape must be counter-clockwise (isClockWise === false),
 * inner cutout holes must be clockwise (isClockWise === true).
 */
function toYUpShape(
  rawShape: THREE.Shape,
  ox: number,
  oy: number,
  scale: number,
  curveSegments: number,
): THREE.Shape {
  const convertPoints = (pts: THREE.Vector2[], wantClockwise: boolean) => {
    const mapped = pts.map(
      (p) => new THREE.Vector2((p.x - ox) * scale, -(p.y - oy) * scale),
    );
    // Drop duplicate closing point if present before winding test
    if (
      mapped.length > 2 &&
      mapped[0].distanceToSquared(mapped[mapped.length - 1]) < 1e-10
    ) {
      mapped.pop();
    }
    const isCW = THREE.ShapeUtils.isClockWise(mapped);
    if (isCW !== wantClockwise) {
      mapped.reverse();
    }
    return mapped;
  };

  const outerPts = convertPoints(rawShape.getPoints(curveSegments), false);
  const shape = new THREE.Shape(outerPts);

  for (const hole of rawShape.holes) {
    const holePts = convertPoints(hole.getPoints(curveSegments), true);
    if (holePts.length >= 3) {
      shape.holes.push(new THREE.Path(holePts));
    }
  }

  return shape;
}

/**
 * Parses one or more closed SVG path `d` strings into Y-up `THREE.Shape[]`,
 * preserving holes and cutouts via SVGLoader.
 */
export function svgPathsToShapes(
  paths: string | readonly string[],
  options: Pick<SvgExtrudeOptions, "scale" | "origin" | "curveSegments" | "fillRule"> = {},
): THREE.Shape[] {
  const pathList = typeof paths === "string" ? [paths] : paths;
  const scale = options.scale ?? 0.01;
  const [ox, oy] = options.origin ?? [0, 0];
  const curveSegments = options.curveSegments ?? 24;
  const fillRule = options.fillRule ?? "evenodd";

  const pathElements = pathList
    .map((d) => `<path d="${d}" fill="#ffffff" fill-rule="${fillRule}" />`)
    .join("");

  const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg">${pathElements}</svg>`;
  const parsed = loader.parse(svgMarkup);

  const shapes: THREE.Shape[] = [];
  for (const shapePath of parsed.paths) {
    const created = SVGLoader.createShapes(shapePath);
    for (const rawShape of created) {
      shapes.push(toYUpShape(rawShape, ox, oy, scale, curveSegments));
    }
  }
  return shapes;
}

/**
 * Converts closed SVG paths into shallow beveled `THREE.ExtrudeGeometry`,
 * preserving cutouts/holes and outward normals.
 */
export function svgToExtrudeGeometry(
  paths: string | readonly string[],
  options: SvgExtrudeOptions,
): THREE.ExtrudeGeometry {
  const curveSegments = options.curveSegments ?? 24;
  const shapes = svgPathsToShapes(paths, {
    scale: options.scale,
    origin: options.origin,
    curveSegments,
    fillRule: options.fillRule,
  });

  const geometry = new THREE.ExtrudeGeometry(shapes, {
    depth: options.depth,
    bevelEnabled: options.bevelEnabled ?? true,
    bevelThickness: options.bevelThickness ?? 0.025,
    bevelSize: options.bevelSize ?? 0.02,
    bevelSegments: options.bevelSegments ?? 3,
    curveSegments,
    steps: 1,
  });

  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Converts closed SVG paths into flat `THREE.ShapeGeometry` for crisp inlay layers.
 */
export function svgToShapeGeometry(
  paths: string | readonly string[],
  options: Pick<SvgExtrudeOptions, "scale" | "origin" | "curveSegments" | "fillRule"> = {},
): THREE.ShapeGeometry {
  const curveSegments = options.curveSegments ?? 24;
  const shapes = svgPathsToShapes(paths, {
    scale: options.scale,
    origin: options.origin,
    curveSegments,
    fillRule: options.fillRule,
  });
  const geometry = new THREE.ShapeGeometry(shapes, curveSegments);
  geometry.computeVertexNormals();
  return geometry;
}
