import catalogue from "./catalogue.json";

// Round down so the public headline never promises more questions than the snapshot contains.
const total = catalogue.reduce((count, row) => count + row.n, 0);
const threshold = Math.floor(total / 1000) * 1000;
const rounded = threshold > 0 && threshold < total;
export const questionCount = (threshold || total).toLocaleString("fr-FR");
export const questionPrefix = rounded ? "+" : "";
export const notionCount = catalogue.length;
