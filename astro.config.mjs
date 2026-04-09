import { defineConfig } from "astro/config";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "AI_Awareness_Program";
const repositoryOwner = (process.env.GITHUB_REPOSITORY_OWNER ?? "pdnMARC").toLowerCase();

export default defineConfig({
  site: `https://${repositoryOwner}.github.io`,
  base: process.env.GITHUB_ACTIONS === "true" ? `/${repository}` : "/"
});
