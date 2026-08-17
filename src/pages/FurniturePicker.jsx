import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const furnitureCatalog = [
  {
    id: "sofa-modern",
    name: "Modern Sofa",
    category: "Seating",
    icon: "🛋️",
    color: "#5b6472",
    size: [3, 1.2, 1],
  },
  {
    id: "sofa-lounge",
    name: "Lounge Sofa",
    category: "Seating",
    icon: "🛋️",
    color: "#8a7462",
    size: [3.5, 1.1, 1],
  },
  {
    id: "armchair",
    name: "Lounge Chair",
    category: "Seating",
    icon: "💺",
    color: "#a48f78",
    size: [1.2, 1.2, 1.2],
  },
  {
    id: "coffee-table",
    name: "Coffee Table",
    category: "Tables",
    icon: "▱",
    color: "#8b6f47",
    size: [2, 0.5, 1],
  },
  {
    id: "dining-table",
    name: "Dining Table",
    category: "Tables",
    icon: "🍽️",
    color: "#76583e",
    size: [2.5, 0.8, 1.2],
  },
  {
    id: "bed",
    name: "Double Bed",
    category: "Bedroom",
    icon: "🛏️",
    color: "#d0c7ba",
    size: [3, 0.7, 2],
  },
  {
    id: "single-bed",
    name: "Single Bed",
    category: "Bedroom",
    icon: "🛏️",
    color: "#b7b0a6",
    size: [2, 0.7, 1],
  },
  {
    id: "wardrobe",
    name: "Wardrobe",
    category: "Storage",
    icon: "🚪",
    color: "#6e5848",
    size: [2, 2.2, 0.7],
  },
  {
    id: "bookshelf",
    name: "Bookshelf",
    category: "Storage",
    icon: "📚",
    color: "#765d48",
    size: [1.5, 2, 0.5],
  },
  {
    id: "desk",
    name: "Study Desk",
    category: "Study",
    icon: "🖥️",
    color: "#765d48",
    size: [1.6, 0.8, 0.7],
  },
  {
    id: "office-chair",
    name: "Office Chair",
    category: "Study",
    icon: "🪑",
    color: "#343b46",
    size: [0.8, 1, 0.8],
  },
  {
    id: "tv-unit",
    name: "TV Unit",
    category: "Entertainment",
    icon: "📺",
    color: "#34383e",
    size: [2.5, 1, 0.5],
  },
  {
    id: "kitchen-counter",
    name: "Kitchen Counter",
    category: "Kitchen",
    icon: "🍳",
    color: "#777b80",
    size: [2.5, 1, 0.7],
  },
  {
    id: "dining-chair",
    name: "Dining Chair",
    category: "Tables",
    icon: "🪑",
    color: "#765d48",
    size: [0.6, 1, 0.6],
  },
  {
    id: "bath-cabinet",
    name: "Bathroom Cabinet",
    category: "Bathroom",
    icon: "🧴",
    color: "#d6d2c8",
    size: [1.2, 0.9, 0.5],
  },
];

const categories = [
  "All",
  "Seating",
  "Tables",
  "Bedroom",
  "Storage",
  "Study",
  "Entertainment",
  "Kitchen",
  "Bathroom",
];

function FurniturePicker() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [plan, setPlan] = useState(null);
  const [selectedRoomId, setSelectedRoomId] =
    useState(null);

  const [category, setCategory] =
    useState("All");

  const [search, setSearch] =
    useState("");

  const [selectedFurniture, setSelectedFurniture] =
    useState([]);

  useEffect(() => {
    try {
      const savedPlan =
        localStorage.getItem(
          "dreamspace_plan"
        );

      if (savedPlan) {
        const parsed = JSON.parse(savedPlan);

        setPlan(parsed);

        if (
          parsed.rooms &&
          parsed.rooms.length > 0
        ) {
          setSelectedRoomId(
            parsed.rooms[0].id
          );
        }
      }

      const savedFurniture =
        localStorage.getItem(
          "dreamspace_furniture_selection"
        );

      if (savedFurniture) {
        setSelectedFurniture(
          JSON.parse(savedFurniture)
        );
      }
    } catch (error) {
      console.error(
        "Could not load DreamSpace data:",
        error
      );
    }
  }, []);

  const selectedRoom = useMemo(() => {
    if (!plan?.rooms) return null;

    return plan.rooms.find(
      (room) => room.id === selectedRoomId
    );
  }, [plan, selectedRoomId]);

  const filteredFurniture =
    furnitureCatalog.filter((item) => {
      const matchesCategory =
        category === "All" ||
        item.category === category;

      const matchesSearch =
        item.name
          .toLowerCase()
          .includes(search.toLowerCase());

      return (
        matchesCategory &&
        matchesSearch
      );
    });

  function addFurniture(item) {
    if (!selectedRoom) return;

    const newFurniture = {
      id:
        Date.now() +
        Math.random(),

      catalogId: item.id,

      name: item.name,

      icon: item.icon,

      color: item.color,

      size: item.size,

      roomId: selectedRoom.id,

      roomName: selectedRoom.name,

      position: [
        0,
        item.size[1] / 2,
        0,
      ],

      rotation: [0, 0, 0],

      scale: [1, 1, 1],
    };

    const updated = [
      ...selectedFurniture,
      newFurniture,
    ];

    setSelectedFurniture(updated);

    localStorage.setItem(
      "dreamspace_furniture_selection",
      JSON.stringify(updated)
    );
  }

  function removeFurniture(id) {
    const updated =
      selectedFurniture.filter(
        (item) => item.id !== id
      );

    setSelectedFurniture(updated);

    localStorage.setItem(
      "dreamspace_furniture_selection",
      JSON.stringify(updated)
    );
  }

  function continueToEditor() {
    localStorage.setItem(
      "dreamspace_furniture_selection",
      JSON.stringify(selectedFurniture)
    );

    navigate(
      `/project/${id}/editor`
    );
  }

  const roomFurniture =
    selectedFurniture.filter(
      (item) =>
        item.roomId === selectedRoomId
    );

  if (!plan) {
    return (
      <div style={styles.loading}>
        <div style={styles.loadingTitle}>
          DreamSpace
        </div>

        <p>
          No home plan found.
        </p>

        <button
          onClick={() =>
            navigate(
              `/project/${id}/plan`
            )
          }
          style={styles.primaryButton}
        >
          Create a plan
        </button>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {/* HEADER */}

      <header style={styles.header}>
        <div>
          <div style={styles.logo}>
            DreamSpace
          </div>

          <div style={styles.subtitle}>
            Furniture Studio
          </div>
        </div>

        <div style={styles.step}>
          STEP 2 / 3
        </div>
      </header>

      {/* MAIN */}

      <main style={styles.main}>
        {/* TITLE */}

        <section style={styles.hero}>
          <div style={styles.eyebrow}>
            FURNITURE
          </div>

          <h1 style={styles.title}>
            Make each room yours.
          </h1>

          <p style={styles.description}>
            Choose furniture for each room.
            Everything you add will appear in
            your 3D home.
          </p>
        </section>

        {/* ROOM SELECTOR */}

        <section style={styles.roomSection}>
          <div style={styles.sectionHeading}>
            <div>
              <h2 style={styles.sectionTitle}>
                Your rooms
              </h2>

              <p style={styles.helper}>
                Select a room to furnish it.
              </p>
            </div>

            <div style={styles.homeStyle}>
              {plan.style}
            </div>
          </div>

          <div style={styles.roomTabs}>
            {plan.rooms.map((room) => {
              const count =
                selectedFurniture.filter(
                  (item) =>
                    item.roomId === room.id
                ).length;

              return (
                <button
                  key={room.id}
                  onClick={() =>
                    setSelectedRoomId(
                      room.id
                    )
                  }
                  style={{
                    ...styles.roomTab,
                    ...(selectedRoomId ===
                    room.id
                      ? styles.roomTabActive
                      : {}),
                  }}
                >
                  <span
                    style={styles.roomIcon}
                  >
                    {room.icon}
                  </span>

                  <span>
                    {room.name}
                  </span>

                  {count > 0 && (
                    <span
                      style={styles.badge}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* CURRENT ROOM */}

        {selectedRoom && (
          <section style={styles.workspace}>
            {/* CATALOG */}

            <div style={styles.catalog}>
              <div
                style={
                  styles.catalogHeader
                }
              >
                <div>
                  <div
                    style={
                      styles.currentRoomLabel
                    }
                  >
                    CURRENT ROOM
                  </div>

                  <h2
                    style={
                      styles.currentRoom
                    }
                  >
                    {selectedRoom.icon}{" "}
                    {selectedRoom.name}
                  </h2>
                </div>

                <div
                  style={
                    styles.roomDimensions
                  }
                >
                  {selectedRoom.width}m ×{" "}
                  {selectedRoom.depth}m
                </div>
              </div>

              {/* SEARCH */}

              <input
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                placeholder="Search furniture..."
                style={styles.search}
              />

              {/* CATEGORIES */}

              <div
                style={
                  styles.categories
                }
              >
                {categories.map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() =>
                        setCategory(
                          item
                        )
                      }
                      style={{
                        ...styles.category,
                        ...(category ===
                        item
                          ? styles.categoryActive
                          : {}),
                      }}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>

              {/* PRODUCTS */}

              <div
                style={
                  styles.furnitureGrid
                }
              >
                {filteredFurniture.map(
                  (item) => (
                    <button
                      key={item.id}
                      onClick={() =>
                        addFurniture(
                          item
                        )
                      }
                      style={
                        styles.furnitureCard
                      }
                    >
                      <div
                        style={{
                          ...styles.objectPreview,
                          background:
                            item.color,
                        }}
                      >
                        <span>
                          {item.icon}
                        </span>
                      </div>

                      <div
                        style={
                          styles.cardInfo
                        }
                      >
                        <strong>
                          {item.name}
                        </strong>

                        <span>
                          {item.category}
                        </span>
                      </div>

                      <div
                        style={
                          styles.addButton
                        }
                      >
                        +
                      </div>
                    </button>
                  )
                )}
              </div>

              {filteredFurniture.length ===
                0 && (
                <div
                  style={
                    styles.emptyCatalog
                  }
                >
                  No furniture found.
                </div>
              )}
            </div>

            {/* ROOM INVENTORY */}

            <aside style={styles.inventory}>
              <div
                style={
                  styles.inventoryHeader
                }
              >
                <div>
                  <div
                    style={
                      styles.inventoryLabel
                    }
                  >
                    ADDED TO ROOM
                  </div>

                  <h3
                    style={
                      styles.inventoryTitle
                    }
                  >
                    {roomFurniture.length}{" "}
                    objects
                  </h3>
                </div>
              </div>

              {roomFurniture.length ===
              0 ? (
                <div
                  style={
                    styles.inventoryEmpty
                  }
                >
                  <div
                    style={
                      styles.emptyIcon
                    }
                  >
                    +
                  </div>

                  <p>
                    This room is empty.
                  </p>

                  <span>
                    Click furniture on
                    the left to add it.
                  </span>
                </div>
              ) : (
                <div
                  style={
                    styles.inventoryList
                  }
                >
                  {roomFurniture.map(
                    (item) => (
                      <div
                        key={item.id}
                        style={
                          styles.inventoryItem
                        }
                      >
                        <div
                          style={{
                            ...styles.inventoryObject,
                            background:
                              item.color,
                          }}
                        >
                          {item.icon}
                        </div>

                        <div
                          style={
                            styles.inventoryInfo
                          }
                        >
                          <strong>
                            {item.name}
                          </strong>

                          <span>
                            {item.size[0]}m
                            {" × "}
                            {item.size[2]}m
                          </span>
                        </div>

                        <button
                          onClick={() =>
                            removeFurniture(
                              item.id
                            )
                          }
                          style={
                            styles.deleteButton
                          }
                        >
                          ×
                        </button>
                      </div>
                    )
                  )}
                </div>
              )}

              {/* ALL ROOMS SUMMARY */}

              <div
                style={
                  styles.summaryBox
                }
              >
                <div
                  style={
                    styles.summaryLabel
                  }
                >
                  WHOLE HOME
                </div>

                {plan.rooms.map(
                  (room) => {
                    const count =
                      selectedFurniture.filter(
                        (item) =>
                          item.roomId ===
                          room.id
                      ).length;

                    return (
                      <div
                        key={room.id}
                        style={
                          styles.summaryRow
                        }
                      >
                        <span>
                          {room.icon}{" "}
                          {room.name}
                        </span>

                        <strong>
                          {count}
                        </strong>
                      </div>
                    );
                  }
                )}
              </div>
            </aside>
          </section>
        )}

        {/* FOOTER */}

        <div style={styles.footer}>
          <div>
            <div
              style={
                styles.summaryTitle
              }
            >
              DESIGN SUMMARY
            </div>

            <div style={styles.summary}>
              {plan.plot.width}m ×{" "}
              {plan.plot.depth}m
              {" • "}
              {plan.floors} floor
              {plan.floors > 1
                ? "s"
                : ""}
              {" • "}
              {plan.rooms.length} rooms
              {" • "}
              {selectedFurniture.length}{" "}
              furniture
            </div>
          </div>

          <button
            onClick={
              continueToEditor
            }
            style={styles.continue}
          >
            Open 3D Editor →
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
    fontFamily:
      "Inter, system-ui, sans-serif",
  },

  header: {
    height: "70px",
    padding: "0 40px",
    display: "flex",
    alignItems: "center",
    justifyContent:
      "space-between",
    borderBottom:
      "1px solid #292e38",
    background:
      "rgba(17,20,27,0.96)",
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
    maxWidth: "1250px",
    margin: "0 auto",
    padding:
      "50px 30px 120px",
  },

  hero: {
    marginBottom: "45px",
  },

  eyebrow: {
    fontSize: "10px",
    letterSpacing: "2px",
    color: "#14b8a6",
    fontWeight: "700",
  },

  title: {
    fontSize: "40px",
    letterSpacing: "-1.5px",
    margin:
      "10px 0 8px",
  },

  description: {
    maxWidth: "620px",
    color: "#89919f",
    fontSize: "14px",
    lineHeight: "1.7",
  },

  roomSection: {
    marginBottom: "35px",
  },

  sectionHeading: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "end",
    marginBottom: "15px",
  },

  sectionTitle: {
    margin: 0,
    fontSize: "15px",
  },

  helper: {
    margin:
      "6px 0 0",
    color: "#6f7785",
    fontSize: "12px",
  },

  homeStyle: {
    padding:
      "7px 12px",
    borderRadius: "20px",
    border:
      "1px solid #303642",
    color: "#14b8a6",
    fontSize: "10px",
  },

  roomTabs: {
    display: "flex",
    gap: "8px",
    overflowX: "auto",
    paddingBottom: "4px",
  },

  roomTab: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding:
      "11px 15px",
    borderRadius: "9px",
    border:
      "1px solid #303642",
    background: "#181c24",
    color: "#9ca3af",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },

  roomTabActive: {
    borderColor:
      "#14b8a6",
    background:
      "rgba(20,184,166,0.1)",
    color: "#14b8a6",
  },

  roomIcon: {
    fontSize: "18px",
  },

  badge: {
    minWidth: "18px",
    height: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent:
      "center",
    borderRadius: "50%",
    background:
      "#14b8a6",
    color: "#071312",
    fontSize: "9px",
    fontWeight: "800",
  },

  workspace: {
    display: "grid",
    gridTemplateColumns:
      "1fr 310px",
    gap: "20px",
    alignItems: "start",
  },

  catalog: {
    minWidth: 0,
    padding: "22px",
    borderRadius: "13px",
    border:
      "1px solid #303642",
    background: "#181c24",
  },

  catalogHeader: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginBottom: "18px",
  },

  currentRoomLabel: {
    fontSize: "9px",
    letterSpacing: "1.5px",
    color: "#14b8a6",
    fontWeight: "700",
  },

  currentRoom: {
    margin:
      "5px 0 0",
    fontSize: "20px",
  },

  roomDimensions: {
    color: "#777f8c",
    fontSize: "11px",
  },

  search: {
    width: "100%",
    boxSizing: "border-box",
    padding: "11px 13px",
    borderRadius: "8px",
    border:
      "1px solid #303642",
    background: "#11141b",
    color: "white",
    outline: "none",
    marginBottom: "12px",
  },

  categories: {
    display: "flex",
    gap: "6px",
    flexWrap: "wrap",
    marginBottom: "20px",
  },

  category: {
    padding:
      "7px 10px",
    borderRadius: "6px",
    border:
      "1px solid #303642",
    background:
      "transparent",
    color: "#777f8c",
    cursor: "pointer",
    fontSize: "10px",
  },

  categoryActive: {
    borderColor:
      "#14b8a6",
    color: "#14b8a6",
    background:
      "rgba(20,184,166,0.08)",
  },

  furnitureGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(3, 1fr)",
    gap: "10px",
  },

  furnitureCard: {
    position: "relative",
    padding: "0",
    overflow: "hidden",
    borderRadius: "10px",
    border:
      "1px solid #303642",
    background: "#11141b",
    color: "white",
    cursor: "pointer",
    textAlign: "left",
  },

  objectPreview: {
    height: "115px",
    display: "flex",
    alignItems: "center",
    justifyContent:
      "center",
    fontSize: "42px",
  },

  cardInfo: {
    display: "flex",
    flexDirection:
      "column",
    gap: "3px",
    padding:
      "10px 11px",
  },

  cardInfoStrong: {
    fontSize: "12px",
  },

  addButton: {
    position: "absolute",
    right: "8px",
    bottom: "8px",
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    background:
      "#14b8a6",
    color: "#071312",
    display: "flex",
    alignItems: "center",
    justifyContent:
      "center",
    fontWeight: "800",
  },

  emptyCatalog: {
    padding: "40px",
    textAlign: "center",
    color: "#777f8c",
  },

  inventory: {
    padding: "20px",
    borderRadius: "13px",
    border:
      "1px solid #303642",
    background: "#181c24",
    position: "sticky",
    top: "20px",
  },

  inventoryHeader: {
    marginBottom: "18px",
  },

  inventoryLabel: {
    fontSize: "9px",
    letterSpacing: "1.5px",
    color: "#14b8a6",
    fontWeight: "700",
  },

  inventoryTitle: {
    margin:
      "5px 0 0",
    fontSize: "21px",
  },

  inventoryEmpty: {
    padding:
      "35px 10px",
    textAlign: "center",
    border:
      "1px dashed #303642",
    borderRadius: "9px",
  },

  emptyIcon: {
    width: "35px",
    height: "35px",
    margin: "0 auto 10px",
    display: "flex",
    alignItems: "center",
    justifyContent:
      "center",
    borderRadius: "50%",
    border:
      "1px solid #3b4350",
    color: "#777f8c",
    fontSize: "20px",
  },

  inventoryEmpty: {
    padding:
      "35px 10px",
    textAlign: "center",
    border:
      "1px dashed #303642",
    borderRadius: "9px",
    color: "#777f8c",
  },

  inventoryList: {
    display: "grid",
    gap: "8px",
  },

  inventoryItem: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    padding: "8px",
    borderRadius: "8px",
    background: "#11141b",
  },

  inventoryObject: {
    width: "38px",
    height: "38px",
    display: "flex",
    alignItems: "center",
    justifyContent:
      "center",
    borderRadius: "6px",
    fontSize: "20px",
  },

  inventoryInfo: {
    flex: 1,
    display: "flex",
    flexDirection:
      "column",
    gap: "3px",
  },

  inventoryInfoSpan: {
    fontSize: "9px",
    color: "#777f8c",
  },

  deleteButton: {
    border: "none",
    background: "transparent",
    color: "#777f8c",
    fontSize: "17px",
    cursor: "pointer",
  },

  summaryBox: {
    marginTop: "20px",
    paddingTop: "15px",
    borderTop:
      "1px solid #303642",
  },

  summaryLabel: {
    fontSize: "9px",
    letterSpacing: "1.5px",
    color: "#777f8c",
    marginBottom: "8px",
  },

  summaryRow: {
    display: "flex",
    justifyContent:
      "space-between",
    padding:
      "6px 0",
    fontSize: "10px",
    color: "#9ca3af",
  },

  footer: {
    position: "sticky",
    bottom: "15px",
    marginTop: "25px",
    padding:
      "17px 20px",
    borderRadius: "13px",
    border:
      "1px solid #303642",
    background:
      "rgba(21,24,32,0.96)",
    backdropFilter:
      "blur(10px)",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
  },

  summaryTitle: {
    fontSize: "9px",
    letterSpacing: "1px",
    color: "#777f8c",
  },

  summary: {
    marginTop: "5px",
    fontSize: "11px",
    color: "#c5cad2",
  },

  continue: {
    padding:
      "12px 18px",
    borderRadius: "8px",
    border: "none",
    background:
      "#14b8a6",
    color: "#071312",
    fontWeight: "700",
    cursor: "pointer",
  },

  loading: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent:
      "center",
    background: "#11141b",
    color: "white",
    fontFamily:
      "Inter, system-ui, sans-serif",
  },

  loadingTitle: {
    fontSize: "28px",
    fontWeight: "700",
    marginBottom: "10px",
  },

  primaryButton: {
    marginTop: "15px",
    padding:
      "11px 18px",
    border: "none",
    borderRadius: "8px",
    background:
      "#14b8a6",
    color: "#071312",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default FurniturePicker;