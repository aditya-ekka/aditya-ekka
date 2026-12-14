/**
 * Personal content — the only file that holds Aditya's details.
 *
 * Visitors get a read-only site. There is no in-browser editor.
 * To change what the site shows, edit this file and redeploy
 * (see README.md for GitHub Pages).
 *
 * Profile photo
 * -------------
 * Save a portrait as public/profile.jpg (the name in `photoFile` below).
 * Dropping that file in place is enough: the page shows it on the next load.
 * Until the file exists, the page shows the initials monogram.
 *
 * Blank fields
 * ------------
 * Leave a value as "" when you do not want a number published yet.
 * If that label is on the page, visitors see "To be added".
 *
 * GPA and SGPA are intentionally blank.
 * The resume PDF (created 31 Mar 2026) prints "CGPA: 6.2" under the
 * IIT (ISM) entry. That figure is recorded only in this comment so you
 * can choose what to publish. It is not shown on the site.
 * The resume does not list an SGPA.
 *
 * Links
 * -----
 * Paste a full URL into `href` only when you have the real address.
 * If `href` is omitted, the page shows the handle as "Not linked yet"
 * and does not invent an address.
 *
 * Adding an item (a language, profile, project, role, or hobby)
 * --------------------------------------------------------------
 * Copy an existing item, give it a unique `id` (used in the URL),
 * and put it in the right `items` array. An empty `items` array
 * shows that group's `emptyMessage` instead of made-up entries.
 */

export type DetailField = {
  label: string;
  /** Empty string displays as "To be added" on the public page. */
  value: string;
  /** Accent styling for a filled-in figure such as a rank or rating. */
  figure?: boolean;
};

export type ProfileItem = {
  /** Unique inside its section. Lowercase, hyphens, no spaces. */
  id: string;
  title: string;
  /** One line on lists. Use "" to omit it. */
  summary: string;
  fields: DetailField[];
  /**
   * Full URL, including https://. Omit rather than guessing.
   * For a profile, set `expectsLink` as well. If `href` is missing,
   * the page shows "Not linked yet" instead of a made-up address.
   */
  href?: string;
  expectsLink?: boolean;
};

export type ItemGroup = {
  id: string;
  title: string;
  /** Shown when `items` is empty. */
  emptyMessage: string;
  items: ProfileItem[];
};

export type Section = {
  id: "basics" | "professional" | "coding" | "hobbies";
  navLabel: string;
  title: string;
  summary: string;
  groups: ItemGroup[];
};

/** File name inside the Vite `public/` folder. */
export const photoFile = "profile.jpg";

export const person = {
  name: "Aditya Ekka",
  initials: "AE",
  age: "20",
  sex: "Male",
  email: "24JE0586@iitism.ac.in",
  admissionNumber: "24JE0586",
  headline: "Bachelor of Technology in Computer Science and Engineering",
  institute: "Indian Institute of Technology (ISM) Dhanbad, Jharkhand",
  studyPeriod: "2024–2028",
};

const linkedInUrl = "https://www.linkedin.com/in/aditya-ekka-356bb2319/";
const gitHubUrl = "https://github.com/aditya-ekka";
const codeforcesUrl = "https://codeforces.com/profile/adie";

export const sections: Section[] = [
  {
    id: "basics",
    navLabel: "Basics",
    title: "Basics",
    summary: "Identity and the contact details printed on the resume.",
    groups: [
      {
        id: "identity",
        title: "Identity",
        emptyMessage: "Details will be added.",
        items: [
          {
            id: "identity",
            title: "Identity",
            summary: "Age 20 · Male",
            fields: [
              { label: "Name", value: person.name },
              { label: "Age", value: person.age },
              { label: "Sex", value: person.sex },
            ],
          },
        ],
      },
      {
        id: "contact",
        title: "Contact",
        emptyMessage: "Details will be added.",
        items: [
          {
            id: "email",
            title: "Email",
            summary: person.email,
            href: "mailto:24JE0586@iitism.ac.in",
            fields: [{ label: "Address", value: person.email }],
          },
          {
            id: "admission-number",
            title: "Admission number",
            summary: person.admissionNumber,
            fields: [{ label: "Number", value: person.admissionNumber }],
          },
          {
            id: "linkedin",
            title: "LinkedIn",
            summary: "aditya-ekka",
            href: linkedInUrl,
            expectsLink: true,
            fields: [
              { label: "Handle", value: "aditya-ekka" },
              { label: "Profile", value: linkedInUrl },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "professional",
    navLabel: "Professional",
    title: "Professional",
    summary: "Academics, skills, and achievements from the resume.",
    groups: [
      {
        id: "education",
        title: "Education",
        emptyMessage: "Details will be added.",
        items: [
          {
            id: "iit-ism",
            title: "Indian Institute of Technology (ISM) Dhanbad",
            summary: `${person.headline} · ${person.studyPeriod}`,
            fields: [
              { label: "Institution", value: person.institute },
              { label: "Credential", value: person.headline },
              { label: "Years", value: person.studyPeriod },
              { label: "GPA", value: "" },
              { label: "SGPA", value: "" },
            ],
          },
          {
            id: "jnv-bengaluru",
            title: "Jawahar Navodaya Vidyalaya, Bengaluru Urban",
            summary: "Class XII (CBSE) · 84.8% · 2022–2024",
            fields: [
              {
                label: "School",
                value:
                  "Jawahar Navodaya Vidyalaya, Bengaluru Urban, Karnataka (Dakshana Foundation)",
              },
              { label: "Credential", value: "Class XII (CBSE)" },
              { label: "Result", value: "84.8%", figure: true },
              { label: "Years", value: "2022–2024" },
            ],
          },
          {
            id: "jnv-surguja",
            title: "Jawahar Navodaya Vidyalaya, Surguja",
            summary: "Class X (CBSE) · 93% · 2017–2022",
            fields: [
              {
                label: "School",
                value: "Jawahar Navodaya Vidyalaya, Surguja, Chhattisgarh",
              },
              { label: "Credential", value: "Class X (CBSE)" },
              { label: "Result", value: "93%", figure: true },
              { label: "Years", value: "2017–2022" },
            ],
          },
        ],
      },
      {
        id: "languages",
        title: "Languages",
        emptyMessage: "Details will be added.",
        items: [
          language("c", "C"),
          language("cpp", "C++"),
          language("java", "Java"),
          language("python", "Python"),
          language("bash", "Bash"),
        ],
      },
      {
        id: "learning",
        title: "Learning",
        emptyMessage: "Details will be added.",
        items: [
          {
            id: "javascript",
            title: "JavaScript",
            summary: "Learning",
            fields: [
              { label: "Name", value: "JavaScript" },
              { label: "Resume heading", value: "Learning" },
            ],
          },
        ],
      },
      {
        id: "tools",
        title: "Tools",
        emptyMessage: "Details will be added.",
        items: [
          tool("vscode", "VS Code", "VS Code"),
          tool("github-tool", "GitHub", "GitHub"),
          tool("linux", "Linux", "Linux Environment"),
          // vim and terminal are not printed on the resume.
          // They are included because the owner stated them as technologies.
          {
            id: "vim",
            title: "vim",
            summary: "",
            fields: [{ label: "Name", value: "vim" }],
          },
          {
            id: "terminal",
            title: "terminal",
            summary: "",
            fields: [{ label: "Name", value: "terminal" }],
          },
        ],
      },
      {
        id: "achievements",
        title: "Achievements",
        emptyMessage: "Details will be added.",
        items: [
          {
            id: "codeforces-rating",
            title: "Codeforces rating",
            summary: "1103",
            href: codeforcesUrl,
            expectsLink: true,
            fields: [
              { label: "Rating", value: "1103", figure: true },
              { label: "Handle", value: "adie" },
              { label: "Profile", value: codeforcesUrl },
            ],
          },
          {
            id: "jee-advanced-2024",
            title: "JEE Advanced 2024",
            summary: "All India ST Category Rank 211",
            fields: [
              {
                label: "Result",
                value: "Qualified with All India ST Category Rank 211",
              },
              { label: "Rank", value: "211", figure: true },
            ],
          },
        ],
      },
      {
        id: "roles",
        title: "Roles",
        emptyMessage: "No roles are listed yet.",
        items: [],
      },
      {
        id: "projects",
        title: "Projects",
        emptyMessage: "No projects are listed yet.",
        items: [],
      },
    ],
  },
  {
    id: "coding",
    navLabel: "Coding profiles",
    title: "Coding profiles",
    summary: "Handles printed on the resume, with the links stored in the file.",
    groups: [
      {
        id: "profiles",
        title: "Profiles",
        emptyMessage: "Details will be added.",
        items: [
          {
            id: "github",
            title: "GitHub",
            summary: "aditya-ekka",
            href: gitHubUrl,
            expectsLink: true,
            fields: [
              { label: "Handle", value: "aditya-ekka" },
              { label: "Profile", value: gitHubUrl },
            ],
          },
          {
            id: "codeforces",
            title: "Codeforces",
            summary: "adie",
            href: codeforcesUrl,
            expectsLink: true,
            fields: [
              { label: "Handle", value: "adie" },
              { label: "Rating", value: "1103", figure: true },
              { label: "Profile", value: codeforcesUrl },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "hobbies",
    navLabel: "Hobbies",
    title: "Hobbies",
    summary: "Personal interests.",
    groups: [
      {
        id: "hobbies",
        title: "Hobbies",
        emptyMessage: "Details will be added.",
        items: [
          // {
          //   id: "example-hobby",
          //   title: "Hobby name",
          //   summary: "One line for the list",
          //   fields: [{ label: "Notes", value: "" }],
          // },
        ],
      },
    ],
  },
];

function language(id: string, name: string): ProfileItem {
  return {
    id,
    title: name,
    summary: "",
    fields: [
      { label: "Name", value: name },
      { label: "Resume heading", value: "Languages" },
    ],
  };
}

function tool(id: string, name: string, printedAs: string): ProfileItem {
  return {
    id,
    title: name,
    summary: "",
    fields: [
      { label: "Name", value: name },
      { label: "As printed", value: printedAs },
      { label: "Resume heading", value: "Tools" },
    ],
  };
}

export function getSection(id: string): Section | undefined {
  return sections.find((section) => section.id === id);
}

export function getItem(
  sectionId: string,
  itemId: string,
): { section: Section; group: ItemGroup; item: ProfileItem } | undefined {
  const section = getSection(sectionId);
  if (!section) return undefined;
  for (const group of section.groups) {
    const item = group.items.find((entry) => entry.id === itemId);
    if (item) return { section, group, item };
  }
  return undefined;
}

/** What visitors see when a labeled value has not been filled in. */
export function shownValue(value: string): string {
  return value.trim() ? value : "To be added";
}
