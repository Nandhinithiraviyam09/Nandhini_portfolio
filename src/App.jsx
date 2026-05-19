export default function App() {
  const skills = [
    "Python",
    "PyTorch",
    "TensorFlow",
    "FastAPI",
    "LangChain",
    "OpenAI API",
    "Claude API",
    "Machine Learning",
    "Deep Learning",
    "LLMs",
    "Docker",
    "GitHub",
    "MongoDB",
    "MySQL",
    "React",
    "Flask",
  ];

  const projects = [
    {
      title: "Interview Bot",
      stack: "Groq API • Ollama • FastAPI • JWT • SQLite",
      description:
        "Built an AI-powered interview platform generating dynamic interview rounds including aptitude, coding, resume-based, and job-description-based questions using LLMs.",
    },
    {
      title: "ECG Cardiac Arrhythmia Detection",
      stack: "Python • Signal Processing • ML",
      description:
        "Developed a wearable-device-integrated cardiac monitoring system for continuous ECG analysis and anomaly detection using machine learning techniques.",
    },
    {
      title: "LLM To-Do & Documentation Tool",
      stack: "Claude API • Prompt Engineering",
      description:
        "Created a smart productivity and documentation assistant using prompt-based workflows that reduced manual work by nearly 80%.",
    },
    {
      title: "Genetic Disorder Risk Predictor",
      stack: "Java • Classification Algorithms",
      description:
        "Implemented a console-based disease risk prediction application for diabetes, cancer, cardiovascular diseases, and hypertension.",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "#000",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        padding: "40px",
      }}
    >
      {/* Hero Section */}
      <section style={{ marginBottom: "80px" }}>
        <p
          style={{
            color: "#888",
            letterSpacing: "4px",
            textTransform: "uppercase",
          }}
        >
          AI / ML Engineer
        </p>

        <h1 style={{ fontSize: "60px", marginTop: "20px" }}>
          Nandhini Devi Esther T
        </h1>

        <p
          style={{
            color: "#bbb",
            fontSize: "20px",
            maxWidth: "700px",
            lineHeight: "1.7",
          }}
        >
          Passionate AI/ML engineering student focused on building
          production-ready AI systems, LLM-powered applications, deep learning
          solutions, and scalable machine learning pipelines.
        </p>

        <div style={{ marginTop: "30px" }}>
          <a
            href="https://github.com/"
            target="_blank"
            style={{
              padding: "14px 28px",
              background: "white",
              color: "black",
              textDecoration: "none",
              borderRadius: "12px",
              marginRight: "15px",
              fontWeight: "bold",
            }}
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            style={{
              padding: "14px 28px",
              border: "1px solid #555",
              color: "white",
              textDecoration: "none",
              borderRadius: "12px",
            }}
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* About */}
      <section style={{ marginBottom: "80px" }}>
        <h2 style={{ fontSize: "40px", marginBottom: "30px" }}>
          About Me
        </h2>

        <div
          style={{
            background: "#111",
            padding: "30px",
            borderRadius: "20px",
          }}
        >
          <p style={{ color: "#ccc", lineHeight: "1.8", fontSize: "18px" }}>
            I am an AI/ML Engineering student with hands-on experience in LLM
            integration, prompt engineering, vector databases, deep learning,
            and full-stack AI development.
          </p>

          <p
            style={{
              color: "#888",
              lineHeight: "1.8",
              marginTop: "20px",
            }}
          >
            Currently interning at Object Automation System Solution Pvt. Ltd.,
            where I work on real-world AI applications and intelligent
            automation systems.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section style={{ marginBottom: "80px" }}>
        <h2 style={{ fontSize: "40px", marginBottom: "30px" }}>
          Technical Skills
        </h2>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
          {skills.map((skill, index) => (
            <div
              key={index}
              style={{
                padding: "12px 20px",
                background: "#111",
                borderRadius: "12px",
                border: "1px solid #333",
              }}
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section style={{ marginBottom: "80px" }}>
        <h2 style={{ fontSize: "40px", marginBottom: "30px" }}>
          Featured Projects
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "25px",
          }}
        >
          {projects.map((project, index) => (
            <div
              key={index}
              style={{
                background: "#111",
                padding: "25px",
                borderRadius: "20px",
                border: "1px solid #222",
              }}
            >
              <h3 style={{ fontSize: "24px" }}>{project.title}</h3>

              <p style={{ color: "#888", marginBottom: "20px" }}>
                {project.stack}
              </p>

              <p style={{ color: "#ccc", lineHeight: "1.7" }}>
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section>
        <h2 style={{ fontSize: "50px", marginBottom: "20px" }}>
          Let’s Connect
        </h2>

        <p
          style={{
            color: "#888",
            fontSize: "18px",
            lineHeight: "1.7",
            marginBottom: "30px",
          }}
        >
          Interested in AI, machine learning, LLMs, or intelligent systems?
          Let’s connect and collaborate.
        </p>

        <a
  href="mailto:nandhinithiraviyam@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    padding: "14px 28px",
    background: "white",
    color: "black",
    textDecoration: "none",
    borderRadius: "12px",
    fontWeight: "bold",
    display: "inline-block",
  }}
>
  Email Me
</a>
      </section>
    </div>
  );
}