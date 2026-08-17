import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/* =========================================================
   ROOM
========================================================= */

function Room({ room, x, z }) {
  return (
    <group position={[x, 0, z]}>
      {/* FLOOR */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[room.width, 0.2, room.depth]} />
        <meshStandardMaterial color="#b8a58c" />
      </mesh>

      {/* BACK WALL */}
      <mesh position={[0, 2, -room.depth / 2]} castShadow>
        <boxGeometry args={[room.width, 4, 0.2]} />
        <meshStandardMaterial color="#e5e0d8" />
      </mesh>

      {/* LEFT WALL */}
      <mesh position={[-room.width / 2, 2, 0]} castShadow>
        <boxGeometry args={[0.2, 4, room.depth]} />
        <meshStandardMaterial color="#e5e0d8" />
      </mesh>

      {/* RIGHT WALL */}
      <mesh position={[room.width / 2, 2, 0]} castShadow>
        <boxGeometry args={[0.2, 4, room.depth]} />
        <meshStandardMaterial color="#e5e0d8" />
      </mesh>

      {/* WINDOW */}
      <mesh
        position={[0, 2.1, -room.depth / 2 - 0.12]}
      >
        <boxGeometry args={[2, 1.5, 0.05]} />

        <meshStandardMaterial
          color="#7dd3fc"
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* WINDOW FRAME */}
      <mesh
        position={[0, 2.9, -room.depth / 2 - 0.15]}
      >
        <boxGeometry args={[2.2, 0.12, 0.12]} />
        <meshStandardMaterial color="#444" />
      </mesh>

      <mesh
        position={[0, 1.3, -room.depth / 2 - 0.15]}
      >
        <boxGeometry args={[2.2, 0.12, 0.12]} />
        <meshStandardMaterial color="#444" />
      </mesh>

      {/* ROOM LABEL */}
      <group position={[0, 3.7, 0]}>
        <mesh>
          <boxGeometry args={[1.8, 0.08, 0.08]} />
          <meshStandardMaterial color="#14b8a6" />
        </mesh>
      </group>
    </group>
  );
}

/* =========================================================
   COLLISION
========================================================= */

function overlaps(a, b, x, z) {
  const aW = (a.size?.[0] || 1) / 2;
  const aD = (a.size?.[2] || 1) / 2;

  const bW = (b.size?.[0] || 1) / 2;
  const bD = (b.size?.[2] || 1) / 2;

  if (!Array.isArray(b.editorPosition)) {
    return false;
  }

  return (
    Math.abs(x - b.editorPosition[0]) <
      aW + bW &&
    Math.abs(z - b.editorPosition[2]) <
      aD + bD
  );
}

/* =========================================================
   FURNITURE
========================================================= */

function FurnitureModel({ item, selected }) {
  const type = (
    item.type ||
    item.name ||
    "furniture"
  ).toLowerCase();

  const color =
    selected
      ? "#14b8a6"
      : item.color || "#777";

  /* BED */
  if (type.includes("bed")) {
    return (
      <group>
        <mesh
          position={[0, 0.3, 0]}
          castShadow
        >
          <boxGeometry args={[2.4, 0.5, 3]} />
          <meshStandardMaterial color={color} />
        </mesh>

        <mesh
          position={[0, 0.65, 0.2]}
          castShadow
        >
          <boxGeometry args={[2.2, 0.3, 2.5]} />
          <meshStandardMaterial color="#eee" />
        </mesh>

        <mesh
          position={[0, 1, -1.2]}
          castShadow
        >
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
      <group>
        <mesh
          position={[0, 0.5, 0]}
          castShadow
        >
          <boxGeometry args={[3, 0.8, 1]} />
          <meshStandardMaterial color={color} />
        </mesh>

        <mesh
          position={[0, 1.05, -0.35]}
          castShadow
        >
          <boxGeometry args={[3, 1, 0.3]} />
          <meshStandardMaterial color={color} />
        </mesh>

        <mesh
          position={[-1.35, 0.95, 0]}
          castShadow
        >
          <boxGeometry
            args={[0.3, 1.1, 1]}
          />
          <meshStandardMaterial color={color} />
        </mesh>

        <mesh
          position={[1.35, 0.95, 0]}
          castShadow
        >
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
      <group>
        <mesh
          position={[0, 1, 0]}
          castShadow
        >
          <boxGeometry args={[2, 0.2, 1.2]} />
          <meshStandardMaterial color={color} />
        </mesh>

        {[
          [-0.8, 0.5],
          [0.8, 0.5],
          [-0.8, -0.5],
          [0.8, -0.5],
        ].map(([x, z], index) => (
          <mesh
            key={index}
            position={[x, 0.5, z]}
            castShadow
          >
            <boxGeometry
              args={[0.15, 1, 0.15]}
            />
            <meshStandardMaterial
              color="#5c3d28"
            />
          </mesh>
        ))}
      </group>
    );
  }

  /* CHAIR */
  if (type.includes("chair")) {
    return (
      <group>
        <mesh
          position={[0, 0.6, 0]}
          castShadow
        >
          <boxGeometry
            args={[0.8, 0.2, 0.8]}
          />
          <meshStandardMaterial color={color} />
        </mesh>

        <mesh
          position={[0, 1.3, -0.3]}
          castShadow
        >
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
      <group>
        <mesh
          position={[0, 0.4, 0]}
          castShadow
        >
          <cylinderGeometry
            args={[0.4, 0.3, 0.8, 16]}
          />
          <meshStandardMaterial color="#b36b3c" />
        </mesh>

        <mesh
          position={[0, 1.3, 0]}
          castShadow
        >
          <sphereGeometry
            args={[0.8, 16, 16]}
          />
          <meshStandardMaterial color="#3f7d4a" />
        </mesh>
      </group>
    );
  }

  /* DEFAULT OBJECT */
  return (
    <mesh castShadow>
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

/* =========================================================
   DRAGGABLE FURNITURE
========================================================= */

function DraggableFurniture({
  item,
  position,
  room,
  roomPosition,
  selected,
  furniture,
  onSelect,
  onMove,
}) {
  const mesh = useRef();

  const { camera, gl } = useThree();

  const dragging = useRef(false);

  const plane = useRef(
    new THREE.Plane(
      new THREE.Vector3(0, 1, 0),
      0
    )
  );

  const offset = useRef(
    new THREE.Vector3()
  );

  function getMousePosition(event) {
    const rect =
      gl.domElement.getBoundingClientRect();

    const mouse = new THREE.Vector2(
      ((event.clientX - rect.left) /
        rect.width) *
        2 -
        1,

      -(
        ((event.clientY - rect.top) /
          rect.height) *
          2 -
          1
      )
    );

    const raycaster =
      new THREE.Raycaster();

    raycaster.setFromCamera(
      mouse,
      camera
    );

    const point =
      new THREE.Vector3();

    raycaster.ray.intersectPlane(
      plane.current,
      point
    );

    return point;
  }

  function snap(value) {
    return Math.round(value / 0.5) * 0.5;
  }

  function handlePointerDown(e) {
    e.stopPropagation();

    onSelect(item.id);

    dragging.current = true;

    const point =
      getMousePosition(e.nativeEvent);

    offset.current
      .copy(mesh.current.position)
      .sub(point);

    gl.domElement.style.cursor =
      "grabbing";
  }

  function handlePointerMove(e) {
    if (!dragging.current) {
      return;
    }

    const point =
      getMousePosition(e.nativeEvent);

    let x = snap(
      point.x + offset.current.x
    );

    let z = snap(
      point.z + offset.current.z
    );

    const roomLeft =
      roomPosition.x -
      room.width / 2;

    const roomRight =
      roomPosition.x +
      room.width / 2;

    const roomTop =
      roomPosition.z -
      room.depth / 2;

    const roomBottom =
      roomPosition.z +
      room.depth / 2;

    const halfW =
      (item.size?.[0] || 1) / 2;

    const halfD =
      (item.size?.[2] || 1) / 2;

    x = Math.max(
      roomLeft + halfW + 0.15,
      Math.min(
        x,
        roomRight - halfW - 0.15
      )
    );

    z = Math.max(
      roomTop + halfD + 0.15,
      Math.min(
        z,
        roomBottom - halfD - 0.15
      )
    );

    const collision =
      furniture.some((other) => {
        if (other.id === item.id) {
          return false;
        }

        if (
          String(other.roomId) !==
          String(item.roomId)
        ) {
          return false;
        }

        return overlaps(
          item,
          other,
          x,
          z
        );
      });

    if (collision) {
      gl.domElement.style.cursor =
        "not-allowed";

      return;
    }

    gl.domElement.style.cursor =
      "grabbing";

    const y =
      (item.size?.[1] || 1) / 2;

    mesh.current.position.set(
      x,
      y,
      z
    );

    onMove(item.id, x, z);
  }

  function handlePointerUp() {
    dragging.current = false;

    gl.domElement.style.cursor =
      "default";
  }

  return (
    <group
      ref={mesh}
      position={position}
      onPointerDown={
        handlePointerDown
      }
      onPointerMove={
        handlePointerMove
      }
      onPointerUp={
        handlePointerUp
      }
    >
      <FurnitureModel
        item={item}
        selected={selected}
      />
    </group>
  );
}

/* =========================================================
   MAIN EDITOR
========================================================= */

function Editor3D() {
  const [plan, setPlan] =
    useState(null);

  const [furniture, setFurniture] =
    useState([]);

  const [selected, setSelected] =
    useState(null);

  const [view, setView] =
    useState("3d");

  /* LOAD DATA */
  useEffect(() => {
    try {
      const savedPlan =
        localStorage.getItem(
          "dreamspace_plan"
        );

      const savedFurniture =
        localStorage.getItem(
          "dreamspace_furniture_selection"
        );

      if (savedPlan) {
        setPlan(JSON.parse(savedPlan));
      }

      if (savedFurniture) {
        const data =
          JSON.parse(savedFurniture);

        const prepared =
          Array.isArray(data)
            ? data.map((item) => ({
                ...item,

                editorPosition:
                  Array.isArray(
                    item.editorPosition
                  )
                    ? item.editorPosition
                    : null,
              }))
            : [];

        setFurniture(prepared);
      }
    } catch (error) {
      console.error(
        "DreamSpace data loading failed:",
        error
      );
    }
  }, []);

  /* SAVE MOVEMENT */
  function moveFurniture(id, x, z) {
    setFurniture((current) => {
      const updated =
        current.map((item) =>
          item.id === id
            ? {
                ...item,

                editorPosition: [
                  x,
                  (item.size?.[1] || 1) /
                    2,
                  z,
                ],
              }
            : item
        );

      localStorage.setItem(
        "dreamspace_furniture_selection",
        JSON.stringify(updated)
      );

      return updated;
    });
  }

  /* NO PLAN */
  if (!plan) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#11141b",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily:
            "Inter, system-ui, sans-serif",
        }}
      >
        No DreamSpace plan found.
      </div>
    );
  }

  /* ROOM POSITIONS */
  const roomPositions = {};

  let currentX = 0;

  plan.rooms.forEach((room) => {
    roomPositions[room.id] = {
      x:
        currentX +
        room.width / 2,

      z: 0,
    };

    currentX +=
      room.width + 1;
  });

  /* DEFAULT FURNITURE POSITIONS */
  const counts = {};

  const positionedFurniture =
    furniture
      .map((item) => {
        const room =
          plan.rooms.find(
            (r) =>
              String(r.id) ===
              String(item.roomId)
          );

        if (!room) {
          console.warn(
            "Furniture room not found:",
            item
          );

          return null;
        }

        const roomPosition =
          roomPositions[room.id];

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
            ((index % 3) - 1) *
              1.5,

          (item.size?.[1] || 1) /
            2,

          (Math.floor(index / 3) -
            1) *
            1.4,
        ];

        const savedPosition =
          item.editorPosition;

        const validSavedPosition =
          Array.isArray(
            savedPosition
          ) &&
          savedPosition.length >= 3;

        return {
          item,

          room,

          roomPosition,

          position:
            validSavedPosition
              ? savedPosition
              : defaultPosition,
        };
      })
      .filter(Boolean);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#11141b",
        overflow: "hidden",
        fontFamily:
          "Inter, system-ui, sans-serif",
      }}
    >
      {/* =====================================================
          TOOLBAR
      ===================================================== */}

      <div
        style={{
          position: "fixed",
          top: 20,
          left: 20,
          right: 20,
          zIndex: 20,

          height: 56,

          padding: "0 16px",

          background:
            "rgba(24,28,36,.95)",

          border:
            "1px solid #303642",

          borderRadius: 14,

          display: "flex",
          alignItems: "center",
          gap: 10,

          color: "white",

          backdropFilter:
            "blur(14px)",

          boxShadow:
            "0 10px 30px rgba(0,0,0,.25)",
        }}
      >
        <strong
          style={{
            fontSize: 16,
          }}
        >
          🏠 DreamSpace
        </strong>

        <span
          style={{
            opacity: 0.3,
            margin: "0 8px",
          }}
        >
          |
        </span>

        <button
          onClick={() =>
            setView("3d")
          }
          style={{
            padding:
              "8px 12px",

            border: "none",

            borderRadius: 8,

            cursor: "pointer",

            background:
              view === "3d"
                ? "#14b8a6"
                : "rgba(255,255,255,.08)",

            color: "white",

            fontWeight: 600,
          }}
        >
          🧊 3D
        </button>

        <button
          onClick={() =>
            setView("top")
          }
          style={{
            padding:
              "8px 12px",

            border: "none",

            borderRadius: 8,

            cursor: "pointer",

            background:
              view === "top"
                ? "#14b8a6"
                : "rgba(255,255,255,.08)",

            color: "white",

            fontWeight: 600,
          }}
        >
          ▦ Floor Plan
        </button>

        <div
          style={{
            marginLeft: "auto",

            fontSize: 12,

            opacity: 0.65,
          }}
        >
          {selected
            ? "Object selected"
            : "Click furniture to select"}
        </div>
      </div>

      {/* =====================================================
          3D CANVAS
      ===================================================== */}

      <Canvas
        shadows
        camera={{
          position:
            view === "top"
              ? [0, 25, 0]
              : [12, 12, 15],

          fov: 45,
        }}
      >
        <color
          attach="background"
          args={["#9ec5d8"]}
        />

        <ambientLight
          intensity={1.5}
        />

        <directionalLight
          position={[
            10,
            15,
            10,
          ]}
          intensity={2}
          castShadow
        />

        <Grid
          infiniteGrid
          fadeDistance={35}
          cellSize={0.5}
          sectionSize={5}
        />

        {/* ROOMS */}
        {plan.rooms.map((room) => {
          const roomPosition =
            roomPositions[room.id];

          if (!roomPosition) {
            return null;
          }

          return (
            <Room
              key={room.id}
              room={room}
              x={roomPosition.x}
              z={roomPosition.z}
            />
          );
        })}

        {/* FURNITURE */}
        {positionedFurniture.map(
          ({
            item,
            room,
            roomPosition,
            position,
          }) => (
            <DraggableFurniture
              key={item.id}
              item={item}
              room={room}
              roomPosition={
                roomPosition
              }
              position={position}
              selected={
                selected === item.id
              }
              furniture={
                furniture
              }
              onSelect={
                setSelected
              }
              onMove={
                moveFurniture
              }
            />
          )
        )}

        <OrbitControls
          enableDamping
          dampingFactor={0.08}
          enabled={!selected}
        />
      </Canvas>

      {/* =====================================================
          LEFT INFO PANEL
      ===================================================== */}

      <div
        style={{
          position: "fixed",
          left: 20,
          bottom: 20,
          zIndex: 20,

          width: 220,

          padding: 16,

          background:
            "rgba(24,28,36,.94)",

          border:
            "1px solid #303642",

          borderRadius: 14,

          color: "white",

          backdropFilter:
            "blur(14px)",
        }}
      >
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            marginBottom: 10,
          }}
        >
          🪑 Furniture
        </div>

        <div
          style={{
            fontSize: 12,
            opacity: 0.6,
            lineHeight: 1.7,
          }}
        >
          {furniture.length} object
          {furniture.length !== 1
            ? "s"
            : ""}{" "}
          loaded
        </div>

        <div
          style={{
            marginTop: 10,
            paddingTop: 10,
            borderTop:
              "1px solid rgba(255,255,255,.08)",
            fontSize: 11,
            opacity: 0.55,
            lineHeight: 1.7,
          }}
        >
          🖱️ Drag objects
          <br />
          🧲 0.5m snapping
          <br />
          🚫 Collision protection
        </div>
      </div>

      {/* =====================================================
          SELECTION PANEL
      ===================================================== */}

      {selected && (
        <div
          style={{
            position: "fixed",
            right: 20,
            bottom: 20,
            zIndex: 20,

            width: 230,

            padding: 16,

            background:
              "rgba(24,28,36,.96)",

            border:
              "1px solid #14b8a6",

            borderRadius: 14,

            color: "white",

            backdropFilter:
              "blur(14px)",
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            ✨ Selected
          </div>

          <div
            style={{
              marginTop: 8,
              fontSize: 14,
            }}
          >
            {furniture.find(
              (item) =>
                item.id === selected
            )?.name ||
              furniture.find(
                (item) =>
                  item.id === selected
              )?.type ||
              "Furniture"}
          </div>

          <button
            onClick={() =>
              setSelected(null)
            }
            style={{
              marginTop: 12,
              width: "100%",
              padding: "8px",

              border: "none",
              borderRadius: 8,

              background:
                "rgba(255,255,255,.08)",

              color: "white",

              cursor: "pointer",
            }}
          >
            Deselect
          </button>
        </div>
      )}

      {/* =====================================================
          BOTTOM HINT
      ===================================================== */}

      <div
        style={{
          position: "fixed",
          bottom: 20,
          left: "50%",
          transform:
            "translateX(-50%)",

          zIndex: 20,

          padding:
            "10px 18px",

          background:
            "rgba(24,28,36,.95)",

          color: "#14b8a6",

          border:
            "1px solid #303642",

          borderRadius: 10,

          fontSize: 12,

          backdropFilter:
            "blur(12px)",
        }}
      >
        🖱️ Drag • 0.5m Snap •
        🚫 No Overlap
      </div>
    </div>
  );
}

export default Editor3D;