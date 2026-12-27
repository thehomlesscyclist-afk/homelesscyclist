export default function (config) {
  config.addPassthroughCopy({ "src/style.css": "style.css", "src/uploads": "uploads" });
  config.addGlobalData("layout", "base.njk");
  config.addFilter("readable", (d) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
  );
  return { dir: { input: "src", output: "_site" } };
}
