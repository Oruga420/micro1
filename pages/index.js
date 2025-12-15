import Head from "next/head";
import { useEffect, useRef } from "react";

const summary =
  "AI Solutions Architect with deep expertise in designing and implementing scalable GenAI systems. Specializes in building multi-agent workflows, RAG pipelines, and Model Context Protocol (MCP) integrations using Python, AWS, and GCP. Proven track record of saving over $1M and 20,000+ man-hours through intelligent automation. Passionate about engineering leadership, mentoring developers, and driving AI adoption in enterprise environments.";

const expertise = [
  {
    title: "AI & ML",
    items: [
      "RAG (Retrieval-Augmented Generation)",
      "Multi-Agent Systems",
      "MCP",
      "OpenAI",
      "Anthropic",
      "Gemini",
      "LangChain",
    ],
  },
  {
    title: "Development",
    items: ["Python", "FastAPI", "Next.js", "Vercel", "Node.js"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS", "Google Cloud Platform (GCP)", "Azure", "CI/CD"],
  },
  {
    title: "Platforms",
    items: ["Salesforce (Agentforce)", "Zapier", "Vector Databases"],
  },
];

const experiences = [
  {
    role: "AI Solutions Architect",
    company: "Assent",
    location: "Remote, Canada",
    dates: "Feb 2025 - Present",
    bullets: [
      "Lead the architecture and implementation of GenAI systems including live RAG, agentic workflows, and custom MCP servers.",
      "Successfully drove internal AI adoption from 47% to 97%, significantly enhancing team proficiency.",
      "Achieved over 20,000 man-hours saved and $1M+ in cost reductions in under a year through AI-driven process automation.",
      "Designed secure, auditable AI frameworks for a regulated compliance platform.",
    ],
  },
  {
    role: "AI Solutions Architect & Founder",
    company: "Sesh | Ai Solutions",
    location: "Toronto, Canada",
    dates: "Nov 2021 - Present",
    bullets: [
      "Designed and built over 120 GenAI applications and 90+ chatbots, moving all to production stages for 30+ diverse clients.",
      "Mentor a community of 100+ developers through weekly tutorials on AI agents, automation, and tooling.",
      "Deliver pro bono AI transformation services to small businesses, integrating CRMs and custom web automations.",
    ],
  },
  {
    role: "Salesforce Consultant (Agentforce)",
    company: "Online Business Systems",
    location: "Toronto, Canada",
    dates: "Jun 2024 - Nov 2024",
    bullets: [
      "Configured and deployed Agentforce AI assistants and Copilot experiences for enterprise clients.",
      "Engineered prompts and actions to ensure agents operated safely within business-critical workflows.",
    ],
  },
  {
    role: "Salesforce Manager",
    company: "Globalization Partners",
    location: "Remote",
    dates: "Nov 2018 - Nov 2023",
    bullets: [
      "Pioneered early GenAI initiatives, including the development of the internal 'GIA' chatbot.",
      "Managed complex integration projects and led a team in adopting AI-assisted development practices ('vibe coding') to increase velocity.",
    ],
  },
];

const education = [
  {
    title: "B.S. Systems Engineering",
    org: "Universidad Marista de MAcrida",
    dates: "2004 - 2007",
    badge: "BS",
  },
  {
    title: "Salesforce Certified AI Associate",
    org: "Salesforce",
    dates: "",
    badge: "AI",
  },
  {
    title: "Salesforce Certified Administrator",
    org: "Salesforce",
    dates: "",
    badge: "ADM",
  },
];

const projects = [
  {
    title: "Tech Speaker",
    description:
      "Delivered talks on GenAI workflows for Latinas in Tech and Somos Latinos in Tech Ottawa.",
  },
  {
    title: "Open Source",
    description:
      "Maintainer of a GitHub portfolio demonstrating production-grade LLM wiring and automation logic.",
  },
];

export default function Home() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext("webgl", { antialias: true }) ||
      canvas.getContext("experimental-webgl");
    if (!gl) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const vertexShaderSource = `
      attribute vec2 a_position;
      attribute float a_size;
      attribute vec3 a_color;
      varying vec3 v_color;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
        gl_PointSize = a_size;
        v_color = a_color;
      }
    `;

    const fragmentShaderSource = `
      precision mediump float;
      varying vec3 v_color;
      void main() {
        float dist = distance(gl_PointCoord, vec2(0.5));
        if (dist > 0.5) discard;
        float alpha = 1.0 - smoothstep(0.3, 0.5, dist);
        gl_FragColor = vec4(v_color, alpha * 0.6);
      }
    `;

    const compileShader = (source, type) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const vertexShader = compileShader(vertexShaderSource, gl.VERTEX_SHADER);
    const fragmentShader = compileShader(fragmentShaderSource, gl.FRAGMENT_SHADER);

    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    const numParticles = 120;
    const particles = [];

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * 2 - 1,
        y: Math.random() * 2 - 1,
        vx: (Math.random() - 0.5) * 0.0025,
        vy: (Math.random() - 0.5) * 0.0025,
        size: Math.random() * 5 + 2,
        r: 0.1 + Math.random() * 0.25,
        g: 0.35 + Math.random() * 0.3,
        b: 0.7 + Math.random() * 0.25,
      });
    }

    const positionLoc = gl.getAttribLocation(program, "a_position");
    const sizeLoc = gl.getAttribLocation(program, "a_size");
    const colorLoc = gl.getAttribLocation(program, "a_color");

    const positionBuffer = gl.createBuffer();
    const sizeBuffer = gl.createBuffer();
    const colorBuffer = gl.createBuffer();

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let animationId;
    const render = () => {
      gl.clearColor(1, 1, 1, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const positions = [];
      const sizes = [];
      const colors = [];

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -1 || p.x > 1) p.vx *= -1;
        if (p.y < -1 || p.y > 1) p.vy *= -1;

        positions.push(p.x, p.y);
        sizes.push(p.size);
        colors.push(p.r, p.g, p.b);
      });

      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(positionLoc);
      gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(sizes), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(sizeLoc);
      gl.vertexAttribPointer(sizeLoc, 1, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(colorLoc);
      gl.vertexAttribPointer(colorLoc, 3, gl.FLOAT, false, 0, 0);

      gl.drawArrays(gl.POINTS, 0, numParticles);
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const handleDownload = () => {
    window.print();
  };

  return (
    <>
      <Head>
        <title>Alejandro De La Mora | AI Solutions Architect</title>
        <meta
          name="description"
          content="AI Solutions Architect specializing in scalable GenAI, multi-agent workflows, and RAG with Python, AWS, and GCP."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <canvas ref={canvasRef} id="webgl-canvas" />

      <header className="header">
        <div className="container hero">
          <div className="hero-text">
            <p className="role-pill">AI Solutions Architect | Senior AI Engineer</p>
            <h1>
              Alejandro <span>De La Mora</span>
            </h1>
            <p className="tagline">GenAI systems, multi-agent workflows, RAG, MCP</p>
            <div className="contact-info">
              <a href="mailto:alex@seshwithfriends.org" aria-label="Email">
                <span className="icon-circle">@</span>
                alex@seshwithfriends.org
              </a>
              <a href="tel:+14372433693" aria-label="Phone">
                <span className="icon-circle">P</span>
                +1 437 243 3693
              </a>
              <a
                href="https://www.linkedin.com/in/amorac/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <span className="icon-circle">IN</span>
                LinkedIn
              </a>
              <a
                href="http://www.eloruga.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website"
              >
                <span className="icon-circle">W</span>
                eloruga.com
              </a>
              <a
                href="https://github.com/Oruga420"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <span className="icon-circle">GH</span>
                GitHub
              </a>
            </div>
          </div>
          <div className="card bubble-card">
            <p className="card-label">Professional Summary</p>
            <p className="summary-text">{summary}</p>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <section className="section" id="skills">
            <div className="section-heading">
              <h2 className="section-title">Areas of Expertise</h2>
              <p className="section-note">Pulled directly from the provided summary</p>
            </div>
            <div className="pill-grid">
              {expertise.map((group) => (
                <div key={group.title} className="pill-card">
                  <h3>{group.title}</h3>
                  <div className="pill-list">
                    {group.items.map((item) => (
                      <span key={item} className="pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="section" id="experience">
            <div className="section-heading">
              <h2 className="section-title">Work Experience</h2>
            </div>
            <div className="timeline">
              {experiences.map((job) => (
                <div key={job.role + job.company} className="experience-item">
                  <div className="experience-top">
                    <div>
                      <div className="experience-title">{job.role}</div>
                      <div className="experience-company">{job.company}</div>
                    </div>
                    <div className="experience-meta">
                      <span>{job.location}</span>
                      <span className="dot">-</span>
                      <span>{job.dates}</span>
                    </div>
                  </div>
                  <ul>
                    {job.bullets.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="section" id="education">
            <div className="section-heading">
              <h2 className="section-title">Education & Certifications</h2>
            </div>
            <div className="education-grid">
              {education.map((item) => (
                <div key={item.title} className="education-item">
                  <div className="education-icon">{item.badge}</div>
                  <div className="education-content">
                    <h3>{item.title}</h3>
                    <p>{item.org}</p>
                    {item.dates && <p className="education-dates">{item.dates}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="section" id="projects">
            <div className="section-heading">
              <h2 className="section-title">Projects & Community</h2>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <div key={project.title} className="project-item">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="download-section">
            <button className="download-btn" onClick={handleDownload} aria-label="Download as PDF">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download as PDF
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
