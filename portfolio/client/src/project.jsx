import { useEffect, useState } from "react";
import { list } from "../lib/api-portfolio.js";

export default function Project() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    list("projects", controller.signal)
      .then(setProjects)
      .catch((error) => {
        if (!controller.signal.aborted) {
          setError(error.message);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <main>
      <h1>My Projects</h1>


      {error && <p role="alert">{error}</p>}

      {projects.map((project) => {
        const completionDate = project.completionDate ?? project.completion;

        return (
          <section key={project._id}>
            <h2>{project.title}</h2>

            {project.image && (
              <img src={project.image} alt={project.title} width="225" />
            )}

            {completionDate && (
              <p>
                <strong>Completion Date:</strong> {completionDate.slice(0, 10)}
              </p>
            )}

            <p>{project.description}</p>
          </section>
        );
      })}
    </main>
  );
}
