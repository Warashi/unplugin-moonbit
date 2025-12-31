import { t as src_default } from "./src-C5U8cFJ1.js";

//#region src/astro.ts
var astro_default = (options) => ({
	name: "unplugin-moonbit",
	hooks: { "astro:config:setup": async (astro) => {
		astro.config.vite.plugins ||= [];
		astro.config.vite.plugins.push(src_default.vite(options));
	} }
});

//#endregion
export { astro_default as default };