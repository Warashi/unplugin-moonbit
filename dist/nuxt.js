import "./src-C5U8cFJ1.js";
import vite_default from "./vite.js";
import webpack_default from "./webpack.js";
import { addVitePlugin, addWebpackPlugin, defineNuxtModule } from "@nuxt/kit";

//#region src/nuxt.ts
var nuxt_default = defineNuxtModule({
	meta: {
		name: "nuxt-unplugin-moonbit",
		configKey: "unpluginStarter"
	},
	defaults: {},
	setup(options, _nuxt) {
		addVitePlugin(() => vite_default(options));
		addWebpackPlugin(() => webpack_default(options));
	}
});

//#endregion
export { nuxt_default as default };