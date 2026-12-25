// Link type: the text of the link in an open work entry
export const LINK_LABELS = {
  blog: "Blog",
  github: "GitHub",
  invite: "Invite",
  linkedin: "LinkedIn",
  publication: "Paper",
  roblox: "Roblox",
  spotify: "Spotify",
  website: "Website",
  youtube: "YouTube",
};

// Add the category id to each work entry. An entry without a category has skill: null.
export function addSkills(work, categories) {
  return work.map((item) => {
    const category = categories.find((c) => c.titles.includes(item.title));
    return { ...item, skill: category ? category.id : null };
  });
}

// Return the featured entries in the order of their cards.
export function getFeatured(work) {
  return work
    .filter((item) => item.featured)
    .sort((a, b) => a.featured - b.featured);
}
