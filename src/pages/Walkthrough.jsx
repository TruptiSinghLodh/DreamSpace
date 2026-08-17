import { Canvas, useThree } from "@react-three/fiber";
import { PointerLockControls } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function Room({ room, x, z }) {
  const [doorOpen, setDoorOpen] = useState(false);

  const wallHeight = 4;
  const wallThickness = 0.2;
  const doorWidth = 1.2;

  const sideLength =
    (room.depth - doorWidth) / 2;

  return (
    <group position={[x, 0, z]}>
      {/* FLOOR */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry
          args={[
            room.width,
            0.2,
            room.depth,
          ]}
        />
        <meshStandardMaterial color="#b8a58c" />
      </mesh>

      {/* BACK WALL */}
      <mesh
        position={[
          0,
          wallHeight / 2,
          -room.depth / 2,
        ]}
      >
        <boxGeometry
          args={[
            room.width,
            wallHeight,
            wallThickness,
          ]}
        />
        <meshStandardMaterial color="#e5e0d8" />
      </mesh>

      {/* LEFT WALL */}
      <mesh
        position={[
          -room.width / 2,
          wallHeight / 2,
          0,
        ]}
      >
        <boxGeometry
          args={[
            wallThickness,
            wallHeight,
            room.depth,
          ]}
        />
        <meshStandardMaterial color="#e5e0d8" />
      </mesh>

      {/* RIGHT WALL - TOP */}
      <mesh
        position={[
          room.width / 2,
          wallHeight / 2,
          -(
            doorWidth / 2 +
            sideLength / 2
          ),
        ]}
      >
        <boxGeometry
          args={[
            wallThickness,
            wallHeight,
            sideLength,
          ]}
        />
        <meshStandardMaterial color="#e5e0d8" />
      </mesh>

      {/* RIGHT WALL - BOTTOM */}
      <mesh
        position={[
          room.width / 2,
          wallHeight / 2,
          doorWidth / 2 +
            sideLength / 2,
        ]}
      >
        <boxGeometry
          args={[
            wallThickness,
            wallHeight,
            sideLength,
          ]}
        />
        <meshStandardMaterial color="#e5e0d8" />
      </mesh>

      {/* WINDOW */}
      <mesh
        position={[
          0,
          2.1,
          -room.depth / 2 - 0.12,
        ]}
      >
        <boxGeometry args={[2, 1.5, 0.05]} />
        <meshStandardMaterial
          color="#7dd3fc"
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* WINDOW FRAME TOP */}
      <mesh
        position={[
          0,
          2.9,
          -room.depth / 2 - 0.15,
        ]}
      >
        <boxGeometry
          args={[2.2, 0.12, 0.12]}
        />
        <meshStandardMaterial color="#444" />
      </mesh>

      {/* WINDOW FRAME BOTTOM */}
      <mesh
        position={[
          0,
          1.3,
          -room.depth / 2 - 0.15,
        ]}
      >
        <boxGeometry
          args={[2.2, 0.12, 0.12]}
        />
        <meshStandardMaterial color="#444" />
      </mesh>

      {/* DOOR */}
      <mesh
        position={[
          room.width / 2 - 0.08,
          1.25,
          doorOpen ? 0.55 : 0,
        ]}
        rotation={[
          0,
          doorOpen ? -Math.PI / 2 : 0,
          0,
        ]}
        onClick={(e) => {
          e.stopPropagation();
          setDoorOpen((value) => !value);
        }}
      >
        <boxGeometry
          args={[
            0.12,
            2.5,
            doorWidth,
          ]}
        />

        <meshStandardMaterial color="#704f35" />
      </mesh>

      {/* DOOR HANDLE */}
      <mesh
        position={[
          room.width / 2 - 0.16,
          1.3,
          doorOpen ? 0.85 : 0.35,
        ]}
      >
        <sphereGeometry
          args={[0.08, 16, 16]}
        />

        <meshStandardMaterial color="#d4af37" />
      </mesh>
    </group>
  );
}

function Furniture({ item, position }) {
  const type = (
    item.type ||
    item.name ||
    "furniture"
  ).toLowerCase();

  const color = item.color || "#777";

  /* BED */
  if (type.includes("bed")) {
    return (
      <group position={position}>
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry
            args={[2.4, 0.5, 3]}
          />
          <meshStandardMaterial color={color} />
        </mesh>

        <mesh position={[0, 0.65, 0.2]}>
          <boxGeometry
            args={[2.2, 0.3, 2.5]}
          />
          <meshStandardMaterial color="#eee" />
        </mesh>

        <mesh position={[0, 1, -1.2]}>
          <boxGeometry
            args={[2.4, 1.2, 0.25]}
          />
          <meshStandardMaterial color="#6b5140" />
        </mesh>
      </group>
    );
  }

  /* SOFA */
  if (
    type.includes("sofa") ||
    type.includes("couch")
  ) {
    return (
      <group position={position}>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry
            args={[3, 0.8, 1]}
          />
          <meshStandardMaterial color={color} />
        </mesh>

        <mesh position={[0, 1.05, -0.35]}>
          <boxGeometry
            args={[3, 1, 0.3]}
          />
          <meshStandardMaterial color={color} />
        </mesh>

        <mesh position={[-1.35, 0.95, 0]}>
          <boxGeometry
            args={[0.3, 1.1, 1]}
          />
          <meshStandardMaterial color={color} />
        </mesh>

        <mesh position={[1.35, 0.95, 0]}>
          <boxGeometry
            args={[0.3, 1.1, 1]}
          />
          <meshStandardMaterial color={color} />
        </mesh>
      </group>
    );
  }

  /* TABLE */
  if (type.includes("table")) {
    return (
      <group position={position}>
        <mesh position={[0, 1, 0]}>
          <boxGeometry
            args={[2, 0.2, 1.2]}
          />
          <meshStandardMaterial color={color} />
        </mesh>

        {[
          [-0.8, 0.5],
          [0.8, 0.5],
          [-0.8, -0.5],
          [0.8, -0.5],
        ].map(([x, z], i) => (
          <mesh
            key={i}
            position={[x, 0.5, z]}
          >
            <boxGeometry
              args={[0.15, 1, 0.15]}
            />
            <meshStandardMaterial color="#5c3d28" />
          </mesh>
        ))}
      </group>
    );
  }

  /* CHAIR */
  if (type.includes("chair")) {
    return (
      <group position={position}>
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry
            args={[0.8, 0.2, 0.8]}
          />
          <meshStandardMaterial color={color} />
        </mesh>

        <mesh position={[0, 1.3, -0.3]}>
          <boxGeometry
            args={[0.8, 1.2, 0.15]}
          />
          <meshStandardMaterial color={color} />
        </mesh>
      </group>
    );
  }

  /* PLANT */
  if (type.includes("plant")) {
    return (
      <group position={position}>
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry
            args={[0.4, 0.3, 0.8, 16]}
          />
          <meshStandardMaterial color="#b36b3c" />
        </mesh>

        <mesh position={[0, 1.3, 0]}>
          <sphereGeometry
            args={[0.8, 16, 16]}
          />
          <meshStandardMaterial color="#3f7d4a" />
        </mesh>
      </group>
    );
  }

  /* DEFAULT */
  return (
    <mesh position={position}>
      <boxGeometry
        args={[
          item.size?.[0] || 1,
          item.size?.[1] || 1,
          item.size?.[2] || 1,
        ]}
      />

      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Player({ plan, furniture }) {
  const { camera } = useThree();
  const keys = useRef({});

  useEffect(() => {
    if (!plan) return;

    camera.position.set(0, 1.7, 3);

    const down = (e) => {
      keys.current[e.code] = true;
    };

    const up = (e) => {
      keys.current[e.code] = false;
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    const speed = 0.08;
    const playerRadius = 0.3;

    const isInsideRoom = (x, z) => {
      let currentX = 0;

      for (const room of plan.rooms) {
        const left = currentX;
        const right =
          currentX + room.width;

        const top =
          -room.depth / 2;

        const bottom =
          room.depth / 2;

        if (
          x >= left &&
          x <= right &&
          z >= top &&
          z <= bottom
        ) {
          return {
            room,
            left,
            right,
            top,
            bottom,
          };
        }

        currentX += room.width + 1;
      }

      return null;
    };

    const collidesWithFurniture = (x, z) => {
      for (const item of furniture) {
        if (!item.editorPosition) {
          continue;
        }

        const fx =
          item.editorPosition[0];

        const fz =
          item.editorPosition[2];

        const halfW =
          (item.size?.[0] || 1) / 2;

        const halfD =
          (item.size?.[2] || 1) / 2;

        const closestX = Math.max(
          fx - halfW,
          Math.min(x, fx + halfW)
        );

        const closestZ = Math.max(
          fz - halfD,
          Math.min(z, fz + halfD)
        );

        const dx = x - closestX;
        const dz = z - closestZ;

        if (
          dx * dx + dz * dz <
          playerRadius * playerRadius
        ) {
          return true;
        }
      }

      return false;
    };

    let frame;

    const move = () => {
      let nextX = camera.position.x;
      let nextZ = camera.position.z;

      const direction =
        new THREE.Vector3();

      camera.getWorldDirection(direction);

      direction.y = 0;
      direction.normalize();

      const right =
        new THREE.Vector3(
          direction.z,
          0,
          -direction.x
        );

      if (keys.current["KeyW"]) {
        nextX += direction.x * speed;
        nextZ += direction.z * speed;
      }

      if (keys.current["KeyS"]) {
        nextX -= direction.x * speed;
        nextZ -= direction.z * speed;
      }

      if (keys.current["KeyA"]) {
        nextX -= right.x * speed;
        nextZ -= right.z * speed;
      }

      if (keys.current["KeyD"]) {
        nextX += right.x * speed;
        nextZ += right.z * speed;
      }

      const room =
        isInsideRoom(nextX, nextZ);

      if (room) {
        nextX = Math.max(
          room.left + playerRadius,
          Math.min(
            nextX,
            room.right - playerRadius
          )
        );

        nextZ = Math.max(
          room.top + playerRadius,
          Math.min(
            nextZ,
            room.bottom - playerRadius
          )
        );

        if (
          !collidesWithFurniture(
            nextX,
            nextZ
          )
        ) {
          camera.position.x = nextX;
          camera.position.z = nextZ;
        }
      }

      camera.position.y = 1.7;

      frame =
        requestAnimationFrame(move);
    };

    move();

    return () => {
      window.removeEventListener(
        "keydown",
        down
      );

      window.removeEventListener(
        "keyup",
        up
      );

      cancelAnimationFrame(frame);
    };
  }, [camera, plan, furniture]);

  return null;
}

function House({ plan, furniture }) {
  if (!plan) return null;

  const roomPositions = {};
  let currentX = 0;

  plan.rooms.forEach((room) => {
    roomPositions[room.id] = {
      x: currentX + room.width / 2,
      z: 0,
    };

    currentX += room.width + 1;
  });

  const counts = {};

  return (
    <group>
      {/* ROOMS */}
      {plan.rooms.map((room) => (
        <Room
          key={room.id}
          room={room}
          x={roomPositions[room.id].x}
          z={roomPositions[room.id].z}
        />
      ))}

      {/* FURNITURE */}
      {furniture.map((item) => {
        const roomPosition =
          roomPositions[item.roomId];

        if (!roomPosition) {
          return null;
        }

        if (!counts[item.roomId]) {
          counts[item.roomId] = 0;
        }

        const index =
          counts[item.roomId]++;

        const defaultPosition = [
          roomPosition.x +
            ((index % 3) - 1) * 1.5,

          (item.size?.[1] || 1) / 2,

          (Math.floor(index / 3) - 1) * 1.4,
        ];

        const position =
          item.editorPosition ||
          defaultPosition;

        return (
          <Furniture
            key={item.id}
            item={item}
            position={position}
          />
        );
      })}
    </group>
  );
}

export default function Walkthrough() {
  const [plan, setPlan] = useState(null);
  const [furniture, setFurniture] = useState([]);
  const [night, setNight] = useState(false);
  const [currentRoom, setCurrentRoom] = useState(null);

  const playerPosition = useRef({
    x: 0,
    z: 3,
  });

  useEffect(() => {
    const savedPlan =
      localStorage.getItem(
        "dreamspace_plan"
      );

    const savedFurniture =
      localStorage.getItem(
        "dreamspace_furniture_selection"
      );

    if (savedPlan) {
      try {
        setPlan(JSON.parse(savedPlan));
      } catch (error) {
        console.error(
          "Failed to load plan:",
          error
        );
      }
    }

    if (savedFurniture) {
      try {
        setFurniture(
          JSON.parse(savedFurniture)
        );
      } catch (error) {
        console.error(
          "Failed to load furniture:",
          error
        );
      }
    }
  }, []);

  useEffect(() => {
    if (!plan) return;

    const checkRoom = () => {
      const x =
        playerPosition.current.x;

      let currentX = 0;
      let found = null;

      plan.rooms.forEach((room) => {
        const start = currentX;
        const end =
          currentX + room.width;

        if (
          x >= start &&
          x <= end
        ) {
          found = room;
        }

        currentX += room.width + 1;
      });

      setCurrentRoom(found);
    };

    const interval =
      setInterval(checkRoom, 200);

    return () =>
      clearInterval(interval);
  }, [plan]);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: night
          ? "#05070c"
          : "#11141b",
      }}
    >
      <Canvas
        camera={{
          position: [0, 1.7, 3],
          fov: 75,
        }}
        onCreated={({ camera }) => {
          const update = () => {
            playerPosition.current.x =
              camera.position.x;

            playerPosition.current.z =
              camera.position.z;

            requestAnimationFrame(update);
          };

          update();
        }}
      >
        {/* SKY */}
        <color
          attach="background"
          args={[
            night
              ? "#05070c"
              : "#87ceeb",
          ]}
        />

        {/* LIGHTING */}
        <ambientLight
          intensity={
            night ? 0.3 : 1.5
          }
        />

        <directionalLight
          position={[10, 15, 10]}
          intensity={
            night ? 0.5 : 2
          }
        />

        {night && (
          <pointLight
            position={[0, 3, 0]}
            intensity={8}
            distance={15}
          />
        )}

        {/* HOUSE */}
        <House
          plan={plan}
          furniture={furniture}
        />

        {/* PLAYER */}
        <Player
          plan={plan}
          furniture={furniture}
        />

        {/* LOOK */}
        <PointerLockControls />
      </Canvas>

      {/* MAIN HUD */}
      <div
        style={{
          position: "fixed",
          top: 20,
          left: 20,
          zIndex: 10,
          padding: "16px 18px",
          background:
            "rgba(20,24,32,.94)",
          color: "white",
          borderRadius: 14,
          fontSize: 13,
          minWidth: 220,
          backdropFilter:
            "blur(12px)",
        }}
      >
        <div
          style={{
            fontSize: 17,
            fontWeight: 700,
          }}
        >
          🏠 DreamSpace
        </div>

        <div
          style={{
            marginTop: 4,
            color: "#14b8a6",
            fontSize: 11,
            fontWeight: 600,
          }}
        >
          WALKTHROUGH MODE
        </div>

        <div
          style={{
            marginTop: 14,
            padding: 12,
            background:
              "rgba(255,255,255,.06)",
            borderRadius: 10,
          }}
        >
          <div
            style={{
              fontSize: 10,
              opacity: 0.55,
            }}
          >
            CURRENT ROOM
          </div>

          <div
            style={{
              marginTop: 5,
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            {currentRoom
              ? currentRoom.name ||
                currentRoom.type ||
                "Room"
              : "Outside"}
          </div>

          {currentRoom && (
            <div
              style={{
                marginTop: 5,
                opacity: 0.6,
              }}
            >
              {currentRoom.width} ×{" "}
              {currentRoom.depth}
            </div>
          )}
        </div>

        <div
          style={{
            marginTop: 12,
            opacity: 0.65,
            lineHeight: 1.8,
          }}
        >
          🖱️ Click → Look
          <br />
          ⌨️ W A S D → Move
        </div>

        <button
          onClick={() =>
            setNight(!night)
          }
          style={{
            marginTop: 12,
            width: "100%",
            padding: "9px",
            border: "none",
            borderRadius: 9,
            cursor: "pointer",
            background: "#14b8a6",
            color: "white",
            fontWeight: 600,
          }}
        >
          {night
            ? "☀️ Day Mode"
            : "🌙 Night Mode"}
        </button>
      </div>

      {/* MINI MAP */}
      {plan && (
        <div
          style={{
            position: "fixed",
            top: 20,
            right: 20,
            zIndex: 10,
            width: 230,
            padding: 14,
            background:
              "rgba(20,24,32,.94)",
            color: "white",
            borderRadius: 14,
            backdropFilter:
              "blur(12px)",
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              marginBottom: 12,
            }}
          >
            🗺️ Floor Plan
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
          >
            {plan.rooms.map(
              (room, index) => {
                const active =
                  currentRoom?.id ===
                  room.id;

                return (
                  <div
                    key={
                      room.id ||
                      index
                    }
                    style={{
                      height: 45,
                      borderRadius: 7,
                      display: "flex",
                      alignItems:
                        "center",
                      padding:
                        "0 10px",
                      background:
                        active
                          ? "#14b8a6"
                          : "rgba(255,255,255,.08)",
                      border:
                        active
                          ? "1px solid #5eead4"
                          : "1px solid rgba(255,255,255,.08)",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight:
                          active
                            ? 700
                            : 500,
                      }}
                    >
                      {room.name ||
                        room.type ||
                        `Room ${
                          index + 1
                        }`}
                    </span>

                    {active && (
                      <span
                        style={{
                          marginLeft:
                            "auto",
                          fontSize: 10,
                        }}
                      >
                        YOU
                      </span>
                    )}
                  </div>
                );
              }
            )}
          </div>
        </div>
      )}
    </div>
  );
}