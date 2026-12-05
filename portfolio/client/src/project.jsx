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

      <section>
        <h2>Untitled Bomb Game</h2>

        <img
          src="/images/project1.png"
          alt="Project 1"
          width="225"
        />

        <p>
          <strong>Completion Date:</strong> In development
        </p>

        <p>
          <strong>My Role:</strong> Programming, Art, and Animation
        </p>

        <p>
          A fun online video game where friends avoid falling bombs to see who is left standing.
        </p>

        <p>
          <strong>Outcome:</strong> Network features and online play
        </p>
      </section>

      <section>
        <h2>Cherubim Never Sleep</h2>

        <img
          src="/images/project2.png"
          alt="Project 2"
          width="225"
        />

        <p>
          <strong>Completion Date:</strong> June 2026
        </p>

        <p>
          <strong>My Role:</strong> Programming, Art, and Music
        </p>

        <p>
          An experimental digital art piece created for the original Game Boy.
        </p>
        <p>
          <strong>Outcome:</strong> This project helped strengthen my 3D modeling and music composition skills.
        </p>
      </section>

      <section>
        <h2>Smash and Grab</h2>

        <img
          src="/images/project3.png"
          alt="Project 3"
          width="225"
        />

        <p>
          <strong>Completion Date:</strong> May 2026
        </p>

        <p>
          <strong>My Role:</strong> Programmer and Artist
        </p>

        <p>
          A short video game where the player breaks into and robs a bank, created for the Playdate game console.
        </p>

        <p>
          <strong>Outcome:</strong> I learned how to organize a small team and coordinate our work toward a shared goal.
        </p>
      </section>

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
