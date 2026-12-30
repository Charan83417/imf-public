'use client';

import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import * as THREE from 'three';

const HYDERABAD = { lat: 17.385, lon: 78.4867 };
const BASE_ROTATION_Y = -2.94;

const EARTH_TEXTURES = [
  '/textures/earth/earth-blue-marble-2048.jpg',
  '/textures/earth/earth_normal_2048.jpg',
  '/textures/earth/earth_specular_2048.jpg',
  '/textures/earth/earth_clouds_1024.png',
  '/textures/earth/earth_lights_2048.png',
];

const SUN_POSITION = new THREE.Vector3(3.1, 2.1, 3.6);
const SUN_DIRECTION = SUN_POSITION.clone().normalize();

const HUBS = [
  { lat: 51.5072, lon: -0.1276, speed: 0.042, offset: 0.03 },
  { lat: 6.5244, lon: 3.3792, speed: 0.037, offset: 0.31 },
  { lat: 25.2048, lon: 55.2708, speed: 0.05, offset: 0.56 },
  { lat: -1.2921, lon: 36.8219, speed: 0.045, offset: 0.78 },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return reduced;
}

function latLonToVector(lat: number, lon: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function buildRoutes() {
  const destination = latLonToVector(HYDERABAD.lat, HYDERABAD.lon, 1.004);

  return HUBS.map((hub) => {
    const origin = latLonToVector(hub.lat, hub.lon, 1.004);
    const startDirection = origin.clone().normalize();
    const endDirection = destination.clone().normalize();
    const separation = startDirection.angleTo(endDirection);
    const rotation = new THREE.Quaternion().setFromUnitVectors(
      startDirection,
      endDirection,
    );
    const identity = new THREE.Quaternion();
    const stepRotation = new THREE.Quaternion();
    const samples = 72;
    const points: THREE.Vector3[] = [];

    for (let index = 0; index <= samples; index += 1) {
      const progress = index / samples;
      stepRotation.slerpQuaternions(identity, rotation, progress);

      const hop = Math.sin(Math.PI * progress);
      const altitude = 0.012 + hop * (0.045 + separation * 0.085);

      points.push(
        startDirection
          .clone()
          .applyQuaternion(stepRotation)
          .multiplyScalar(1 + altitude),
      );
    }

    const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
    const tube = new THREE.TubeGeometry(curve, 96, 0.0042, 5, false);

    return { ...hub, origin, curve, tube };
  });
}

function CameraRig() {
  const { camera, size } = useThree();

  useEffect(() => {
    if (size.width < 2 || size.height < 2) return;

    const perspective = camera as THREE.PerspectiveCamera;
    const aspect = size.width / size.height;
    const fov = THREE.MathUtils.degToRad(perspective.fov);
    const effectiveAspect = Math.min(Math.max(aspect, 0.5), 1);
    const fitDistance = 1.32 / (Math.tan(fov / 2) * effectiveAspect);

    perspective.position.set(0, 0.16, Math.max(4.3, fitDistance));
    perspective.lookAt(0, 0, 0);
    perspective.updateMatrixWorld();
    perspective.updateProjectionMatrix();
  }, [camera, size]);

  return null;
}

function FlightRoutes({ reduced }: { reduced: boolean }) {
  const routes = useMemo(() => buildRoutes(), []);
  const planeRefs = useRef<Array<THREE.Mesh | null>>([]);

  const planeGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      0, 0.001, 0.05, -0.028, 0, -0.028, 0, 0.001, -0.008, 0.028, 0, -0.028,
    ]);

    geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    geometry.computeVertexNormals();

    return geometry;
  }, []);

  const temp = useMemo(
    () => ({
      point: new THREE.Vector3(),
      tangent: new THREE.Vector3(),
      up: new THREE.Vector3(),
      right: new THREE.Vector3(),
      correctedUp: new THREE.Vector3(),
      matrix: new THREE.Matrix4(),
    }),
    [],
  );

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;

    routes.forEach((route, index) => {
      const plane = planeRefs.current[index];
      if (!plane) return;

      const progress = reduced ? route.offset : (time * route.speed + route.offset) % 1;

      route.curve.getPointAt(progress, temp.point);
      route.curve.getTangentAt(progress, temp.tangent).normalize();
      temp.up.copy(temp.point).normalize();
      temp.right.crossVectors(temp.up, temp.tangent).normalize();
      temp.correctedUp.crossVectors(temp.tangent, temp.right).normalize();
      temp.matrix.makeBasis(temp.right, temp.correctedUp, temp.tangent);

      plane.position.copy(temp.point).addScaledVector(temp.up, 0.008);
      plane.quaternion.setFromRotationMatrix(temp.matrix);
    });
  });

  return (
    <group>
      {routes.map((route, index) => (
        <group key={`${route.lat}-${route.lon}`}>
          <mesh geometry={route.tube} renderOrder={3}>
            <meshBasicMaterial
              color="#f2e6d2"
              transparent
              opacity={0.44}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>

          <mesh position={route.origin}>
            <sphereGeometry args={[0.007, 10, 10]} />
            <meshBasicMaterial
              color="#f2e6d2"
              transparent
              opacity={0.68}
              toneMapped={false}
            />
          </mesh>

          <mesh
            ref={(node) => {
              planeRefs.current[index] = node;
            }}
            geometry={planeGeometry}
          >
            <meshBasicMaterial
              color="#fbf3e2"
              side={THREE.DoubleSide}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Globe({ labelRef }: { labelRef: RefObject<HTMLDivElement | null> }) {
  const group = useRef<THREE.Group>(null);
  const clouds = useRef<THREE.Mesh>(null);
  const marker = useRef<THREE.Mesh>(null);
  const reduced = useReducedMotion();
  const { camera, gl, size } = useThree();

  const [earthMap, normalMap, specularMap, cloudsMap, lightsMap] = useLoader(
    THREE.TextureLoader,
    EARTH_TEXTURES,
  ) as THREE.Texture[];

  useEffect(() => {
    earthMap.colorSpace = THREE.SRGBColorSpace;
    cloudsMap.colorSpace = THREE.SRGBColorSpace;
    lightsMap.colorSpace = THREE.SRGBColorSpace;

    const maxAnisotropy = gl.capabilities.getMaxAnisotropy();
    for (const texture of [earthMap, normalMap, specularMap, cloudsMap, lightsMap]) {
      texture.anisotropy = Math.min(8, maxAnisotropy);
      texture.needsUpdate = true;
    }
  }, [cloudsMap, earthMap, gl, lightsMap, normalMap, specularMap]);

  const normalScale = useMemo(() => new THREE.Vector2(0.55, 0.55), []);
  const specularColor = useMemo(() => new THREE.Color('#5a7d6c'), []);
  const markerPosition = useMemo(
    () => latLonToVector(HYDERABAD.lat, HYDERABAD.lon, 1.006),
    [],
  );
  const projected = useMemo(() => new THREE.Vector3(), []);
  const markerWorld = useMemo(() => new THREE.Vector3(), []);
  const cameraDirection = useMemo(() => new THREE.Vector3(), []);
  const spin = useRef(0);
  const tilt = useRef({ x: 0, y: 0 });

  const atmosphere = useMemo(
    () => ({
      uniforms: { uColor: { value: new THREE.Color('#7fb9c8') } },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying vec3 vNormal;
        void main() {
          float rim = pow(max(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 2.2);
          gl_FragColor = vec4(uColor, 1.0) * rim * 0.6;
        }
      `,
    }),
    [],
  );

  const night = useMemo(
    () => ({
      uniforms: {
        uMap: { value: lightsMap },
        uSunDirection: { value: SUN_DIRECTION.clone() },
        uIntensity: { value: 1.1 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldNormal;
        void main() {
          vUv = uv;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        uniform vec3 uSunDirection;
        uniform float uIntensity;
        varying vec2 vUv;
        varying vec3 vWorldNormal;
        void main() {
          vec3 city = texture2D(uMap, vUv).rgb;
          float sun = dot(normalize(vWorldNormal), normalize(uSunDirection));
          float night = smoothstep(0.14, -0.22, sun);
          vec3 glow = city * vec3(1.0, 0.88, 0.7) * night * uIntensity;
          gl_FragColor = vec4(glow, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    }),
    [lightsMap],
  );

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    const step = Math.min(delta, 0.1);

    if (group.current) {
      if (!reduced) {
        spin.current = (spin.current + step * 0.075) % (Math.PI * 2);
      }

      const targetTiltX = reduced ? 0 : state.pointer.y * 0.025;
      const targetTiltY = reduced
        ? 0
        : state.pointer.x * 0.055 + Math.sin(time * 0.11) * 0.01;

      tilt.current.x = THREE.MathUtils.damp(tilt.current.x, targetTiltX, 2.4, step);
      tilt.current.y = THREE.MathUtils.damp(tilt.current.y, targetTiltY, 2.4, step);

      group.current.rotation.y = BASE_ROTATION_Y + spin.current + tilt.current.y;
      group.current.rotation.x = 0.02 + tilt.current.x;
    }

    if (clouds.current && !reduced) {
      clouds.current.rotation.y = time * 0.0016;
    }

    if (marker.current && labelRef.current && size.width > 2 && size.height > 2) {
      marker.current.getWorldPosition(markerWorld);
      projected.copy(markerWorld).project(camera);

      const x = (projected.x * 0.5 + 0.5) * size.width;
      const y = (-projected.y * 0.5 + 0.5) * size.height;

      labelRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
        1,
      )}px, 0)`;

      cameraDirection.copy(camera.position).sub(markerWorld).normalize();
      const facing = markerWorld.normalize().dot(cameraDirection);
      const tagMargin = 64;
      const tagHidden = facing < 0.06 || x < tagMargin || x > size.width - tagMargin;

      labelRef.current.classList.toggle('is-behind', tagHidden);

      if (!labelRef.current.classList.contains('is-ready')) {
        labelRef.current.classList.add('is-ready');
      }
    }
  });

  return (
    <group ref={group} rotation={[0.02, BASE_ROTATION_Y, 0]}>
      <mesh>
        <sphereGeometry args={[1, 96, 96]} />
        <meshPhongMaterial
          map={earthMap}
          normalMap={normalMap}
          normalScale={normalScale}
          specularMap={specularMap}
          specular={specularColor}
          shininess={16}
        />
      </mesh>

      <mesh renderOrder={1}>
        <sphereGeometry args={[1.002, 96, 96]} />
        <shaderMaterial
          uniforms={night.uniforms}
          vertexShader={night.vertexShader}
          fragmentShader={night.fragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={clouds} scale={1.006} renderOrder={2}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhongMaterial map={cloudsMap} transparent opacity={0.5} depthWrite={false} />
      </mesh>

      <mesh scale={1.1} renderOrder={5}>
        <sphereGeometry args={[1, 64, 64]} />
        <shaderMaterial
          uniforms={atmosphere.uniforms}
          vertexShader={atmosphere.vertexShader}
          fragmentShader={atmosphere.fragmentShader}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <FlightRoutes reduced={reduced} />

      <mesh ref={marker} position={markerPosition}>
        <sphereGeometry args={[0.011, 16, 16]} />
        <meshBasicMaterial color="#f8f0dd" toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function HeroGlobe() {
  const labelRef = useRef<HTMLDivElement>(null);

  return (
    <div className="hero-globe">
      <Canvas
        camera={{ position: [0, 0.18, 4.9], fov: 33, near: 0.1, far: 20 }}
        dpr={[1, 1.8]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMappingExposure: 1.05,
        }}
        fallback={<div className="hero-globe-static" aria-hidden="true" />}
        aria-hidden="true"
      >
        <CameraRig />
        <ambientLight intensity={0.26} />
        <directionalLight position={SUN_POSITION} intensity={3.1} color="#fff3e0" />
        <directionalLight position={[-3.8, 0.9, -1.4]} intensity={0.35} color="#9fc4d8" />

        <Suspense fallback={null}>
          <Globe labelRef={labelRef} />
        </Suspense>
      </Canvas>

      <div className="hero-globe-shade" aria-hidden="true" />

      <div className="hero-globe-tag" ref={labelRef} aria-hidden="true">
        <span className="hero-globe-tag-dot" />
        <span className="hero-globe-tag-line" />
        <span className="hero-globe-tag-copy">
          <strong>Hyderabad</strong>
          <span>India</span>
        </span>
      </div>
    </div>
  );
}
