import "../styles/home.css";
import "../styles/cards.css";
import { Link } from "react-router-dom";

const semesters = [1, 2, 3, 4, 5, 6, 7];

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1 className="hero-title">
          Aprendemos juntos,
          <span>compartimos conocimiento</span>
        </h1>

        <p className="hero-text">
          <strong>StudyHub</strong> es una plataforma creada por estudiantes,
          para estudiantes. Compartimos recursos, prácticas y material de apoyo
          organizados por semestre y curso.
        </p>

        <p className="hero-text">
          Nuestro objetivo es facilitar el acceso al conocimiento y fomentar el
          aprendizaje colaborativo a lo largo de la carrera.
        </p>
      </section>

      <section className="semesters">
        <h2>Selecciona tu semestre</h2>

        <div className="semester-grid">
          {semesters.map((s) => (
            <article key={s} className="card">
              <h3>Semestre {s}</h3>
              <p>
                Accede a los cursos y recursos correspondientes a este semestre.
              </p>
              <Link to={`/semester/${s}`}>
                Ver cursos
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
