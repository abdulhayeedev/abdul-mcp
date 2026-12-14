const base = "https://abdulhayeedev.com";

export default function sitemap() {
  return ["", "/work", "/about", "/mcp", "/contact"].map((path) => ({
    url: base + path,
    lastModified: new Date(),
  }));
}
