import { Link } from "react-router-dom";
import { getSection, person, shownValue } from "../content/profile";
import { usePageTitle } from "../usePageTitle";

export function Overview() {
  usePageTitle();
  const basics = getSection("basics");
  const professional = getSection("professional");
  const coding = getSection("coding");
  const hobbies = getSection("hobbies");
  const degree = professional?.groups
    .find((group) => group.id === "education")
    ?.items.find((item) => item.id === "iit-ism");
  const gpa = degree?.fields.find((field) => field.label === "GPA");
  const sgpa = degree?.fields.find((field) => field.label === "SGPA");
  const hobbyItems = hobbies?.groups.flatMap((group) => group.items) ?? [];
  const hobbyMessage =
    hobbies?.groups.find((group) => group.items.length === 0)?.emptyMessage ??
    "Details will be added.";

  return (
    <>
      <section className="hero" aria-labelledby="overview-title">
        <div>
          <p className="kicker">Profile</p>
          <h1 id="overview-title">Hello, I'm {person.name}.</h1>
          <p className="hero-copy">
            {person.headline} at {person.institute}.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href={`mailto:${person.email}`}>
              Get in touch
            </a>
            <Link className="secondary-action" to="/professional">
              View education
            </Link>
          </div>
        </div>
        <dl className="hero-stats" aria-label="Profile highlights">
          <div>
            <dd>2024–2028</dd>
            <dt>Study period</dt>
          </div>
          <div>
            <dd>1103</dd>
            <dt>Codeforces rating</dt>
          </div>
          <div>
            <dd>211</dd>
            <dt>JEE ST rank</dt>
          </div>
        </dl>
      </section>
      <div className="cards">
        <article className="card">
          <h2>
            <Link to="/basics">Basics</Link>
          </h2>
          <p className="card-copy">{basics?.summary}</p>
          <dl className="facts">
            <div>
              <dt>Name</dt>
              <dd>{person.name}</dd>
            </div>
            <div>
              <dt>Age</dt>
              <dd>{person.age}</dd>
            </div>
            <div>
              <dt>Sex</dt>
              <dd>{person.sex}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </dd>
            </div>
            <div>
              <dt>Admission number</dt>
              <dd>{person.admissionNumber}</dd>
            </div>
          </dl>
          <ItemLinks sectionId="basics" />
        </article>

        <article className="card">
          <h2>
            <Link to="/professional">Professional</Link>
          </h2>
          <p className="card-copy">{person.headline}</p>
          <p className="card-copy">{person.institute}</p>
          <p className="card-copy">{person.studyPeriod}</p>
          <dl className="facts">
            <div>
              <dt>GPA</dt>
              <dd className={gpa?.value.trim() ? "figure" : "pending"}>
                {shownValue(gpa?.value ?? "")}
              </dd>
            </div>
            <div>
              <dt>SGPA</dt>
              <dd className={sgpa?.value.trim() ? "figure" : "pending"}>
                {shownValue(sgpa?.value ?? "")}
              </dd>
            </div>
          </dl>
          <GroupLinks sectionId="professional" groupIds={["education", "achievements"]} />
        </article>

        <article className="card">
          <h2>
            <Link to="/coding">Coding profiles</Link>
          </h2>
          <p className="card-copy">{coding?.summary}</p>
          <ProfileList />
        </article>

        <article className="card">
          <h2>
            <Link to="/hobbies">Hobbies</Link>
          </h2>
          {hobbyItems.length === 0 ? (
            <p className="empty">{hobbyMessage}</p>
          ) : (
            <ul className="link-list">
              {hobbyItems.map((item) => (
                <li key={item.id}>
                  <Link to={`/hobbies/${item.id}`}>{item.title}</Link>
                </li>
              ))}
            </ul>
          )}
        </article>
      </div>
    </>
  );
}

function ItemLinks({ sectionId }: { sectionId: string }) {
  const section = getSection(sectionId);
  if (!section) return null;
  return (
    <GroupLinks
      sectionId={sectionId}
      groupIds={section.groups.map((group) => group.id)}
    />
  );
}

function GroupLinks({
  sectionId,
  groupIds,
}: {
  sectionId: string;
  groupIds: string[];
}) {
  const section = getSection(sectionId);
  if (!section) return null;
  const items = section.groups
    .filter((group) => groupIds.includes(group.id))
    .flatMap((group) => group.items);
  if (items.length === 0) return null;
  return (
    <ul className="link-list">
      {items.map((item) => (
        <li key={item.id}>
          <Link to={`/${sectionId}/${item.id}`}>
            <span>{item.title}</span>
            {item.summary ? <span className="item-summary">{item.summary}</span> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ProfileList() {
  const section = getSection("coding");
  const items = section?.groups.flatMap((group) => group.items) ?? [];
  return (
    <ul className="link-list">
      {items.map((item) => (
        <li key={item.id}>
          <Link to={`/coding/${item.id}`}>
            <span>{item.title}</span>
            <span className="item-summary">{item.summary}</span>
          </Link>
          {item.href ? (
            <a className="external" href={item.href}>
              {item.href}
            </a>
          ) : item.expectsLink ? (
            <p className="pending">Not linked yet</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
