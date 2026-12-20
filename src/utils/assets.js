// Resolves image file names from data files to real URLs.
// Missing files return null so components can show a placeholder.
const projectImages = import.meta.glob("../assets/projects/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

const rootImages = import.meta.glob("../assets/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

export function getProjectImage(name) {
  if (!name) return null;
  return projectImages[`../assets/projects/${name}`] ?? null;
}

export function getProfileImage(name) {
  if (!name) return null;
  return rootImages[`../assets/${name}`] ?? null;
}