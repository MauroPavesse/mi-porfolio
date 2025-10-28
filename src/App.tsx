import photo from "./assets/photo.jpg";
import "./App.css";
import Project from "./components/ProjectCard";
import GIESImage from "./assets/GIES.png";
import Reservacanchita1 from "./assets/ReservaCanchita/reservacanchita1.png";
import Reservacanchita2 from "./assets/ReservaCanchita/reservacanchita2.png";
import Reservacanchita3 from "./assets/ReservaCanchita/reservacanchita3.png";
import cvFile from "./assets/CV.pdf";

function App() {
  return (
    <>
      <div className="hero">
        <div className="hero-div">
          <img src={photo} alt="Mauro Pavesse" />
          <div>
            <h2>Hola, soy Mauro Pavesse</h2>
            <p>Ingeniero en Informática</p>
            <button
              onClick={() => {
                const projects = document.getElementById(
                  "projects"
                ) as HTMLElement;
                if (projects)
                  window.scrollTo({
                    top: projects.offsetTop,
                    behavior: "smooth",
                  });
              }}
            >
              Ver proyectos ↓
            </button>
            <button
              onClick={() => {
                const link = document.createElement("a");
                link.href = cvFile;
                link.download = "CV_MauroPavesse.pdf";
                link.click();
              }}
            >
              CV ↓
            </button>
          </div>
        </div>
      </div>

      <div className="aboutme">
        <h2>Sobre mí</h2>
        <p>
          Me apasiona crear soluciones tecnológicas innovadoras que mejoren la
          vida de las personas. <br />
          Tengo habilidades en diversas tecnologías y siempre estoy buscando
          aprender y crecer profesionalmente. <br />
          Me considero una persona curiosa, detallista y enfocada en el
          aprendizaje constante.
        </p>
      </div>

      <div className="skills">
        <h2>Habilidades</h2>
        <div className="tech-container">
          <h3>Frontend:</h3>
          <div className="tech-item">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
              alt="HTML logo"
            />
            <span>HTML5</span>
          </div>

          <div className="tech-item">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
              alt="CSS logo"
            />
            <span>CSS3</span>
          </div>

          <div className="tech-item">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
              alt="React logo"
            />
            <span>React</span>
          </div>

          <div className="tech-item">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg"
              alt="C# logo"
            />
            <span>Razor Page</span>
          </div>
        </div>
        <div className="tech-container">
          <h3>Backend:</h3>
          <div className="tech-item">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg"
              alt="C# logo"
            />
            <span>C# .NET</span>
          </div>
          <div className="tech-item">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg"
              alt="MySQL logo"
            />
            <span>MySQL</span>
          </div>
          <div className="tech-item">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg"
              alt="SQL Server logo"
            />
            <span>SQL Server</span>
          </div>
          <div className="tech-item">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/entityframeworkcore/entityframeworkcore-original.svg"
              alt="EntityFramework logo"
            />
            <span>EntityFramework</span>
          </div>
        </div>
        <div className="tech-container">
          <h3>Herramientas:</h3>
          <div className="tech-item">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg"
              alt="Jira logo"
            />
            <span>Jira</span>
          </div>
          <div className="tech-item">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/confluence/confluence-original.svg"
              alt="Confluence logo"
            />
            <span>Confluence</span>
          </div>
          <div className="tech-item">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bitbucket/bitbucket-original.svg"
              alt="Bitbucket logo"
            />
            <span>Bitbucket</span>
          </div>
          <div className="tech-item">
            <img
              src="https://img.icons8.com/?size=100&id=62856&format=png&color=FFFFFF"
              alt="GitHub logo"
            />
            <span>Github</span>
          </div>
          <div className="tech-item">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/slack/slack-original.svg"
              alt="Slack logo"
            />
            <span>Slack</span>
          </div>
        </div>
      </div>

      <div className="projects" id="projects">
        <h2>Proyectos</h2>
        <Project
          title="GIES"
          description="Sistema de gestión de ventas de servicios públicos desarrollado en c# .NET, con base de datos MySQL y EntityFramework. Implementa autenticación y autorización de usuarios, gestión de clientes, facturación y reportes."
          imageUrls={[GIESImage]}
        />
        <hr></hr>
        <Project
          title="Reserva Canchita"
          description="Página WEB para la reserva de canchas de fútbol, desarrollada con C# RazorPage. Incluye funcionalidades como selección de horarios, visualización de reservas y gráficos."
          imageUrls={[Reservacanchita1, Reservacanchita2, Reservacanchita3]}
          projectUrl="https://github.com/MauroPavesse/ReservaCanchita"
          projectDemo="https://demo.reservacanchita.online"
        />
      </div>

      <div className="experience">
        <h2>Experiencia / Formación</h2>
        <h3>Experiencia profesional</h3>
        <ul>
          <li>
            EtheraLink (2023-2025): Trabaje con el equipo de desarrollo
            elaborando un sistema desde cero sobre venta de servicios públicos.
            Además comenzamos a desarrollar una página web para gestión de
            pagos.
          </li>
          <li>
            StoreSys (2024-2025): Entré en el area técnica, desarrollando un
            sistema con más de 500 clientes el cual está desarrollado en
            visualfox. Aprendí su desarrollo y el uso de DBF, muy buena
            experiencia.
          </li>
        </ul>
        <h3>Formación académica</h3>
        <p>
          Me recibí de Ingeniero en Informática en la Universidad Atlantida
          Argentina en 2025. Durante mi carrera, realicé prácticas profesionales
          en la empresa EtheraLink, la cual trabajé desde 2023. Además, he
          asistido a varios cursos y talleres para mantenerme actualizado con
          las últimas tendencias tecnológicas.
        </p>
      </div>

      <div className="contact">
        <h2>Contacto</h2>
        <div className="contact-buttons">
          <a
            href="https://www.linkedin.com/in/mauropavesse"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn linkedin"
          >
            <i className="devicon-linkedin-plain"></i>
            LinkedIn
          </a>

          <a
            href="https://github.com/MauroPavesse"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn github"
          >
            <i className="devicon-github-original"></i>
            GitHub
          </a>

          <a
            href="mailto:mauro-pavesse@hotmail.com"
            className="contact-btn email"
          >
            <i className="fas fa-envelope"></i>
            Email
          </a>

          <a
            href="https://wa.me/5492257666627"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn whatsapp"
          >
            <i className="fab fa-whatsapp"></i>
            WhatsApp
          </a>
        </div>
        <p>mauro-pavesse@hotmail.com</p>
      </div>
    </>
  );
}

export default App;
