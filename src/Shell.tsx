import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { person, photoFile, sections } from "./content/profile";

export function Shell() {
  return (
    <div className="app">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="rail">
        <NavLink to="/" className="wordmark" end>
          <Portrait />
          <span>
            <span className="wordmark-name">{person.name}</span>
            <span className="wordmark-role">{person.headline}</span>
          </span>
        </NavLink>
        <p className="rail-meta">{person.institute}</p>
        <p className="rail-meta">{person.studyPeriod}</p>
        <div className="rail-links" aria-label="Social profiles">
          <a href="https://github.com/aditya-ekka" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/aditya-ekka-356bb2319/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:24JE0586@iitism.ac.in">Email</a>
        </div>
        <nav className="rail-nav" aria-label="Profile">
          <NavLink to="/" end>
            Overview
          </NavLink>
          {sections.map((section) => (
            <NavLink key={section.id} to={`/${section.id}`}>
              {section.navLabel}
            </NavLink>
          ))}
        </nav>
      </header>
      <div className="canvas" id="content">
        <Outlet />
        <p className="footer">Aditya Ekka · IIT (ISM) Dhanbad</p>
      </div>
    </div>
  );
}

function Portrait() {
  const src = `${import.meta.env.BASE_URL}${photoFile}`;
  const [state, setState] = useState<"loading" | "ready" | "missing">("loading");

  return (
    <span className="portrait">
      {state !== "ready" && (
        <span className="monogram" aria-hidden="true">
          {person.initials}
        </span>
      )}
      {state !== "missing" && (
        <img
          src={src}
          alt=""
          onLoad={() => setState("ready")}
          onError={() => setState("missing")}
        />
      )}
    </span>
  );
}
