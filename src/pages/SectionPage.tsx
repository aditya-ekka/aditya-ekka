import { Link, useParams } from "react-router-dom";
import { getSection } from "../content/profile";
import { Missing } from "../Missing";
import { usePageTitle } from "../usePageTitle";

export function SectionPage() {
  const { sectionId } = useParams();
  const section = sectionId ? getSection(sectionId) : undefined;
  usePageTitle(section?.title);

  if (!section) {
    return <Missing />;
  }

  return (
    <>
      <p className="kicker">
        <Link to="/">Overview</Link>
      </p>
      <h1>{section.title}</h1>
      <p className="lede">{section.summary}</p>
      {section.groups.map((group) => (
        <section key={group.id} className="group" aria-labelledby={`${group.id}-heading`}>
          <h2 id={`${group.id}-heading`}>{group.title}</h2>
          {group.items.length === 0 ? (
            <p className="empty">{group.emptyMessage}</p>
          ) : (
            <ul className="link-list">
              {group.items.map((item) => (
                <li key={item.id}>
                  <Link to={`/${section.id}/${item.id}`}>
                    <span>{item.title}</span>
                    {item.summary ? (
                      <span className="item-summary">{item.summary}</span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  );
}
