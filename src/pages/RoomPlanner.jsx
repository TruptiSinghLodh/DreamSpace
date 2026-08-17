import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const roomTypes = [
  {
    id: "living",
    name: "Living Room",
    icon: "🛋️",
    defaultWidth: 5,
    defaultDepth: 4,
  },
  {
    id: "bedroom",
    name: "Bedroom",
    icon: "🛏️",
    defaultWidth: 4,
    defaultDepth: 4,
  },
  {
    id: "kitchen",
    name: "Kitchen",
    icon: "🍳",
    defaultWidth: 4,
    defaultDepth: 3,
  },
  {
    id: "bathroom",
    name: "Bathroom",
    icon: "🚿",
    defaultWidth: 2.5,
    defaultDepth: 2.5,
  },
  {
    id: "dining",
    name: "Dining Room",
    icon: "🍽️",
    defaultWidth: 4,
    defaultDepth: 3,
  },
  {
    id: "study",
    name: "Study",
    icon: "📚",
    defaultWidth: 3,
    defaultDepth: 3,
  },
];

const styleOptions = [
  "Modern",
  "Minimalist",
  "Traditional",
  "Industrial",
  "Coastal",
];

function RoomPlanner() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [plotWidth, setPlotWidth] = useState(12);
  const [plotDepth, setPlotDepth] = useState(10);
  const [floors, setFloors] = useState(1);
  const [style, setStyle] = useState("Modern");
  const [rooms, setRooms] = useState([]);

  function addRoom(roomType) {
    const newRoom = {
      id: Date.now() + Math.random(),
      type: roomType.id,
      name: roomType.name,
      icon: roomType.icon,
      width: roomType.defaultWidth,
      depth: roomType.defaultDepth,
      floor: 1,
    };

    setRooms((current) => [...current, newRoom]);
  }

  function removeRoom(roomId) {
    setRooms((current) =>
      current.filter((room) => room.id !== roomId)
    );
  }

  function updateRoom(roomId, field, value) {
    setRooms((current) =>
      current.map((room) =>
        room.id === roomId
          ? {
              ...room,
              [field]: Number(value),
            }
          : room
      )
    );
  }

  function savePlan() {
    const plan = {
      projectId: id,
      plot: {
        width: plotWidth,
        depth: plotDepth,
      },
      floors,
      style,
      rooms,
    };

    localStorage.setItem(
      "dreamspace_plan",
      JSON.stringify(plan)
    );

    navigate(`/project/${id}/furniture`);
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <div style={styles.logo}>DreamSpace</div>

          <div style={styles.subtitle}>
            Home Planner
          </div>
        </div>

        <div style={styles.step}>STEP 1 / 3</div>
      </header>

      <main style={styles.main}>
        <section style={styles.hero}>
          <div style={styles.eyebrow}>
            HOME PLANNER
          </div>

          <h1 style={styles.title}>
            Build the bones of your home.
          </h1>

          <p style={styles.description}>
            Tell DreamSpace what you're building.
            We'll turn your choices into a space
            you can actually walk through.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>
            01 — Plot
          </h2>

          <div style={styles.plotGrid}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Plot Width
              </label>

              <div style={styles.inputWrapper}>
                <input
                  type="number"
                  min="5"
                  value={plotWidth}
                  onChange={(e) =>
                    setPlotWidth(Number(e.target.value))
                  }
                  style={styles.input}
                />

                <span style={styles.unit}>
                  meters
                </span>
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Plot Depth
              </label>

              <div style={styles.inputWrapper}>
                <input
                  type="number"
                  min="5"
                  value={plotDepth}
                  onChange={(e) =>
                    setPlotDepth(Number(e.target.value))
                  }
                  style={styles.input}
                />

                <span style={styles.unit}>
                  meters
                </span>
              </div>
            </div>

            <div style={styles.plotPreview}>
              <div
                style={{
                  ...styles.plotShape,
                  width: `${Math.min(
                    plotWidth * 8,
                    150
                  )}px`,
                  height: `${Math.min(
                    plotDepth * 6,
                    80
                  )}px`,
                }}
              />

              <span>
                {plotWidth}m × {plotDepth}m
              </span>
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>
            02 — Floors
          </h2>

          <div style={styles.floorOptions}>
            {[1, 2, 3].map((number) => (
              <button
                key={number}
                onClick={() => setFloors(number)}
                style={{
                  ...styles.floorButton,
                  ...(floors === number
                    ? styles.floorActive
                    : {}),
                }}
              >
                <strong>{number}</strong>

                <span>
                  {number === 1
                    ? "Ground floor"
                    : `${number} floors`}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>
            03 — Character
          </h2>

          <div style={styles.styleGrid}>
            {styleOptions.map((item) => (
              <button
                key={item}
                onClick={() => setStyle(item)}
                style={{
                  ...styles.styleButton,
                  ...(style === item
                    ? styles.styleActive
                    : {}),
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section style={styles.section}>
          <div style={styles.roomHeader}>
            <div>
              <h2 style={styles.sectionTitle}>
                04 — Rooms
              </h2>

              <p style={styles.helper}>
                Add the rooms you want in your home.
              </p>
            </div>

            <div style={styles.roomCount}>
              {rooms.length} rooms
            </div>
          </div>

          <div style={styles.roomPicker}>
            {roomTypes.map((room) => (
              <button
                key={room.id}
                onClick={() => addRoom(room)}
                style={styles.roomOption}
              >
                <span style={styles.roomIcon}>
                  {room.icon}
                </span>

                <span>{room.name}</span>

                <span style={styles.plus}>+</span>
              </button>
            ))}
          </div>

          {rooms.length > 0 && (
            <div style={styles.selectedRooms}>
              {rooms.map((room, index) => (
                <div
                  key={room.id}
                  style={styles.roomCard}
                >
                  <div style={styles.roomCardTop}>
                    <div>
                      <span style={styles.roomNumber}>
                        ROOM {index + 1}
                      </span>

                      <h3 style={styles.roomName}>
                        {room.icon} {room.name}
                      </h3>
                    </div>

                    <button
                      onClick={() =>
                        removeRoom(room.id)
                      }
                      style={styles.remove}
                    >
                      Remove
                    </button>
                  </div>

                  <div style={styles.roomInputs}>
                    <div>
                      <label style={styles.smallLabel}>
                        Width
                      </label>

                      <input
                        type="number"
                        min="1"
                        value={room.width}
                        onChange={(e) =>
                          updateRoom(
                            room.id,
                            "width",
                            e.target.value
                          )
                        }
                        style={styles.smallInput}
                      />
                    </div>

                    <div>
                      <label style={styles.smallLabel}>
                        Depth
                      </label>

                      <input
                        type="number"
                        min="1"
                        value={room.depth}
                        onChange={(e) =>
                          updateRoom(
                            room.id,
                            "depth",
                            e.target.value
                          )
                        }
                        style={styles.smallInput}
                      />
                    </div>

                    <div>
                      <label style={styles.smallLabel}>
                        Floor
                      </label>

                      <select
                        value={room.floor}
                        onChange={(e) =>
                          updateRoom(
                            room.id,
                            "floor",
                            e.target.value
                          )
                        }
                        style={styles.smallInput}
                      >
                        {Array.from(
                          { length: floors },
                          (_, i) => (
                            <option
                              key={i + 1}
                              value={i + 1}
                            >
                              {i + 1}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <div style={styles.footer}>
          <div>
            <div style={styles.summaryTitle}>
              Your starting point
            </div>

            <div style={styles.summary}>
              {plotWidth}m × {plotDepth}m
              {" • "}
              {floors} floor
              {floors > 1 ? "s" : ""}
              {" • "}
              {rooms.length} rooms
              {" • "}
              {style}
            </div>
          </div>

          <button
            onClick={savePlan}
            disabled={rooms.length === 0}
            style={{
              ...styles.continue,
              ...(rooms.length === 0
                ? styles.disabled
                : {}),
            }}
          >
            Continue to Furniture →
          </button>
        </div>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#11141b",
    color: "#f4f5f7",
    fontFamily: "Inter, system-ui, sans-serif",
  },

  header: {
    height: "70px",
    padding: "0 40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid #292e38",
    background: "rgba(17,20,27,0.96)",
  },

  logo: {
    fontSize: "20px",
    fontWeight: "750",
  },

  subtitle: {
    marginTop: "2px",
    fontSize: "11px",
    color: "#7f8796",
  },

  step: {
    fontSize: "10px",
    letterSpacing: "1.5px",
    color: "#14b8a6",
    fontWeight: "700",
  },

  main: {
    maxWidth: "1050px",
    margin: "0 auto",
    padding: "55px 35px 100px",
  },

  hero: {
    marginBottom: "55px",
  },

  eyebrow: {
    fontSize: "10px",
    letterSpacing: "2px",
    color: "#14b8a6",
    fontWeight: "700",
  },

  title: {
    fontSize: "42px",
    letterSpacing: "-1.5px",
    margin: "10px 0",
  },

  description: {
    maxWidth: "620px",
    color: "#89919f",
    fontSize: "14px",
    lineHeight: "1.7",
  },

  section: {
    marginBottom: "45px",
  },

  sectionTitle: {
    fontSize: "15px",
    marginBottom: "20px",
    color: "#e5e7eb",
  },

  plotGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1.2fr",
    gap: "15px",
    alignItems: "center",
  },

  inputGroup: {
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #2c323d",
    background: "#181c24",
  },

  label: {
    display: "block",
    fontSize: "10px",
    color: "#858d9c",
    marginBottom: "9px",
    textTransform: "uppercase",
    letterSpacing: "1px",
  },

  inputWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

  input: {
    width: "100%",
    padding: "11px",
    borderRadius: "7px",
    border: "1px solid #303642",
    background: "#11141b",
    color: "white",
    outline: "none",
    fontSize: "16px",
  },

  unit: {
    fontSize: "11px",
    color: "#777f8c",
  },

  plotPreview: {
    height: "120px",
    borderRadius: "12px",
    border: "1px solid #2c323d",
    background: "#181c24",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    color: "#777f8c",
    fontSize: "11px",
  },

  plotShape: {
    maxWidth: "150px",
    maxHeight: "80px",
    minWidth: "40px",
    minHeight: "30px",
    border: "1px solid #14b8a6",
    background: "rgba(20,184,166,0.1)",
  },

  floorOptions: {
    display: "flex",
    gap: "12px",
  },

  floorButton: {
    width: "170px",
    padding: "18px",
    borderRadius: "11px",
    border: "1px solid #303642",
    background: "#181c24",
    color: "#8b93a1",
    cursor: "pointer",
    textAlign: "left",
  },

  floorActive: {
    borderColor: "#14b8a6",
    background: "rgba(20,184,166,0.08)",
    color: "#14b8a6",
  },

  styleGrid: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },

  styleButton: {
    padding: "12px 20px",
    borderRadius: "8px",
    border: "1px solid #303642",
    background: "#181c24",
    color: "#858d9c",
    cursor: "pointer",
  },

  styleActive: {
    borderColor: "#14b8a6",
    color: "#14b8a6",
    background: "rgba(20,184,166,0.1)",
  },

  roomHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "end",
  },

  helper: {
    marginTop: "-12px",
    marginBottom: "20px",
    color: "#6f7785",
    fontSize: "12px",
  },

  roomCount: {
    fontSize: "12px",
    color: "#14b8a6",
  },

  roomPicker: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "10px",
  },

  roomOption: {
    padding: "16px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    borderRadius: "10px",
    border: "1px solid #303642",
    background: "#181c24",
    color: "#d5d9df",
    cursor: "pointer",
    textAlign: "left",
  },

  roomIcon: {
    fontSize: "22px",
  },

  plus: {
    marginLeft: "auto",
    color: "#14b8a6",
    fontSize: "18px",
  },

  selectedRooms: {
    marginTop: "20px",
    display: "grid",
    gap: "10px",
  },

  roomCard: {
    padding: "18px",
    borderRadius: "11px",
    border: "1px solid #303642",
    background: "#181c24",
  },

  roomCardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "start",
  },

  roomNumber: {
    fontSize: "9px",
    letterSpacing: "1.5px",
    color: "#14b8a6",
    fontWeight: "700",
  },

  roomName: {
    margin: "6px 0 15px",
    fontSize: "15px",
  },

  remove: {
    border: "none",
    background: "transparent",
    color: "#777f8c",
    cursor: "pointer",
    fontSize: "11px",
  },

  roomInputs: {
    display: "flex",
    gap: "12px",
  },

  smallLabel: {
    display: "block",
    fontSize: "9px",
    color: "#777f8c",
    marginBottom: "5px",
  },

  smallInput: {
    width: "100px",
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #303642",
    background: "#11141b",
    color: "white",
  },

  footer: {
    position: "sticky",
    bottom: "15px",
    padding: "18px 20px",
    borderRadius: "13px",
    border: "1px solid #303642",
    background: "rgba(21,24,32,0.96)",
    backdropFilter: "blur(10px)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  summaryTitle: {
    fontSize: "10px",
    color: "#777f8c",
    textTransform: "uppercase",
    letterSpacing: "1px",
  },

  summary: {
    marginTop: "5px",
    fontSize: "12px",
    color: "#c5cad2",
  },

  continue: {
    padding: "12px 18px",
    borderRadius: "8px",
    border: "none",
    background: "#14b8a6",
    color: "#071312",
    fontWeight: "700",
    cursor: "pointer",
  },

  disabled: {
    opacity: 0.4,
    cursor: "not-allowed",
  },
};

export default RoomPlanner;