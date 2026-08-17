import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const createProject = () => {
    navigate("/project/new/plan");
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <div style={styles.logo}>DreamSpace</div>
          <div style={styles.subtitle}>
            Design it. Build it. Walk through it.
          </div>
        </div>

        <button style={styles.profileButton}>T</button>
      </header>

      <main style={styles.main}>
        <div style={styles.welcome}>
          <div>
            <p style={styles.eyebrow}>YOUR WORKSPACE</p>
            <h1 style={styles.title}>Your homes</h1>
            <p style={styles.description}>
              Create a space, experiment with ideas, and walk through
              your design before it becomes reality.
            </p>
          </div>

          <button
            style={styles.createButton}
            onClick={createProject}
          >
            + Create new home
          </button>
        </div>

        <section style={styles.projects}>
          <div style={styles.emptyCard}>
            <div style={styles.emptyIcon}>⌂</div>

            <h2>No homes yet</h2>

            <p>
              Your first home starts here.
              Create a project and bring your idea into 3D.
            </p>

            <button
              style={styles.secondaryButton}
              onClick={createProject}
            >
              Create your first home
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f1117",
    color: "#f5f7fa",
    fontFamily:
      "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  },

  header: {
    height: "72px",
    padding: "0 40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid #242832",
  },

  logo: {
    fontSize: "21px",
    fontWeight: "700",
    letterSpacing: "-0.5px",
  },

  subtitle: {
    marginTop: "3px",
    fontSize: "12px",
    color: "#7f8796",
  },

  profileButton: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    border: "1px solid #303642",
    background: "#1b1f28",
    color: "#ffffff",
    cursor: "pointer",
  },

  main: {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "70px 40px",
  },

  welcome: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: "40px",
  },

  eyebrow: {
    margin: "0 0 10px",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "1.5px",
    color: "#14b8a6",
  },

  title: {
    margin: 0,
    fontSize: "48px",
    lineHeight: "1",
    letterSpacing: "-2px",
  },

  description: {
    maxWidth: "560px",
    marginTop: "18px",
    color: "#8f97a6",
    fontSize: "15px",
    lineHeight: "1.7",
  },

  createButton: {
    padding: "13px 20px",
    borderRadius: "10px",
    border: "none",
    background: "#14b8a6",
    color: "#07110f",
    fontWeight: "700",
    cursor: "pointer",
  },

  projects: {
    marginTop: "55px",
  },

  emptyCard: {
    minHeight: "340px",
    border: "1px dashed #303642",
    borderRadius: "18px",
    background: "#151820",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "40px",
  },

  emptyIcon: {
    fontSize: "42px",
    marginBottom: "20px",
    color: "#14b8a6",
  },

  secondaryButton: {
    marginTop: "18px",
    padding: "11px 18px",
    borderRadius: "9px",
    border: "1px solid #303642",
    background: "#1b1f28",
    color: "#ffffff",
    cursor: "pointer",
  },
};

export default Dashboard;