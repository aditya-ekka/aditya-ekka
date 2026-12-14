import { Link } from "react-router-dom";

export function Missing() {
  return (
    <>
      <h1>Not in this profile</h1>
      <p className="lede">That page is not part of the record.</p>
      <p>
        <Link className="back" to="/">
          Back to overview
        </Link>
      </p>
    </>
  );
}
