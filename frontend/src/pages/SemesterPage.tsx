import { useParams, Navigate } from "react-router-dom";
import { semesters } from "../data/semesters";
import "../styles/semester.css";

export default function SemesterPage() {
  const { id } = useParams();
  const semesterId = Number(id);

  const courses = semesters[semesterId];

  // Si el semestre no existe
  if (!courses) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="semester">
      <header className="semester-header">
        <h1>Semestre {semesterId}</h1>
        <p>
          Cursos correspondientes a este semestre. Aquí encontrarás
          recursos, prácticas y material de apoyo para cada curso.
        </p>
      </header>

      <section className="course-grid" role="list">
        {courses.map((course) => (
          <article
            key={course.code}
            className="course-card"
            role="listitem"
          >
            <header className="course-header">
              <span className="course-code">{course.code}</span>
              <span className="course-meta">
                {course.credits} cr · {course.hours}
              </span>
            </header>

            <h2 className="course-title">{course.name}</h2>

            <button
              className="course-button"
              aria-label={`Ver recursos de ${course.name}`}
            >
              Ver recursos →
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}
