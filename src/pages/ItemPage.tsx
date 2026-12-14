import { Link, useParams } from "react-router-dom";
import { getItem, shownValue } from "../content/profile";
import { Missing } from "../Missing";
import { usePageTitle } from "../usePageTitle";

export function ItemPage() {
  const { sectionId, itemId } = useParams();
  const match =
    sectionId && itemId ? getItem(sectionId, itemId) : undefined;
  usePageTitle(match ? `${match.item.title} · ${match.section.title}` : undefined);

  if (!match) {
    return <Missing />;
  }

  const { section, group, item } = match;
  const external = item.href?.startsWith("http");

  return (
    <>
      <p className="kicker">
        <Link to="/">Overview</Link>
        <span aria-hidden="true"> / </span>
        <Link to={`/${section.id}`}>{section.title}</Link>
      </p>
      <h1>{item.title}</h1>
      {item.summary ? <p className="lede">{item.summary}</p> : null}
      <p className="back-row">
        <Link className="back" to={`/${section.id}`}>
          Back to {section.title}
        </Link>
      </p>
      <p className="group-label">{group.title}</p>
      <dl className="detail">
        {item.fields.map((field) => {
          const blank = field.value.trim().length === 0;
          const linked = field.value === item.href && item.href;
          return (
            <div key={field.label}>
              <dt>{field.label}</dt>
              <dd className={blank ? "pending" : field.figure ? "figure" : undefined}>
                {linked ? (
                  <a href={item.href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
                    {item.href}
                  </a>
                ) : (
                  shownValue(field.value)
                )}
              </dd>
            </div>
          );
        })}
      </dl>
      {item.href ? (
        <p>
          <a
            className="external"
            href={item.href}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {external ? "Open profile" : "Email"}
          </a>
        </p>
      ) : item.expectsLink ? (
        <p className="pending">Not linked yet</p>
      ) : null}
    </>
  );
}
