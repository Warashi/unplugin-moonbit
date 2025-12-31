import { spawn } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { createUnplugin } from "unplugin";

//#region src/index.ts
const MBT_PREFIX = "mbt:";
const VIRTUAL_MODULE_PREFIX = "\0mbt:";
const unpluginFactory = (options) => {
	const { root = process.cwd(), mode = "release", target = "js", showLogs = true } = options ?? {};
	let moduleInfo = null;
	let logBuffer = [];
	let errorBuffer = [];
	const buildDir = path.join(root, "target", target, mode, "build");
	const fileExt = target === "js" ? ".js" : ".wasm";
	function readModuleInfo() {
		const modPath = path.join(root, "moon.mod.json");
		try {
			const content = fs.readFileSync(modPath, "utf-8");
			const mod = JSON.parse(content);
			return {
				name: mod.name || "",
				source: mod.source || "src"
			};
		} catch {
			return null;
		}
	}
	function resolveModulePath(id) {
		if (!moduleInfo) return null;
		const parts = id.slice(4).split("/");
		if (parts.length < 2) return null;
		const moduleNameParts = moduleInfo.name.split("/");
		const pathParts = parts.slice(moduleNameParts.length);
		if (pathParts.length === 0) {
			const rootModuleName = moduleNameParts[moduleNameParts.length - 1];
			return path.join(buildDir, `${rootModuleName}${fileExt}`);
		}
		const moduleName = pathParts[pathParts.length - 1];
		return path.join(buildDir, ...pathParts, `${moduleName}${fileExt}`);
	}
	function clearErrorBuffer() {
		errorBuffer = [];
	}
	function printErrorBuffer() {
		if (errorBuffer.length === 0) return;
		console.log("\n");
		console.log("\x1B[1;31m--- MoonBit Build Errors ---\x1B[0m\n");
		errorBuffer.forEach((line) => {
			process.stderr.write(line + "\n");
		});
		console.log("\n\x1B[1;31m----------------------------\x1B[0m\n");
	}
	function printBuildSuccess() {
		console.log("\n\x1B[1;32m--- MoonBit Build OK ---\x1B[0m\n");
	}
	function log(message, type = "info") {
		const formattedMessage = `[36m[moonbit][0m ${message}`;
		logBuffer.push(formattedMessage);
		if (showLogs) switch (type) {
			case "error":
				errorBuffer.push(message);
				process.stderr.write(formattedMessage + "\n");
				break;
			case "warn":
				console.warn(formattedMessage);
				break;
			default: console.log(formattedMessage);
		}
	}
	return {
		name: "unplugin-moonbit",
		enforce: "pre",
		resolveId(id) {
			if (id.startsWith(MBT_PREFIX)) {
				const resolved = resolveModulePath(id);
				if (resolved && fs.existsSync(resolved)) return VIRTUAL_MODULE_PREFIX + id.slice(4);
				if (errorBuffer.length > 0) printErrorBuffer();
				console.error(`\x1b[31m[moonbit] Could not resolve: ${id} -> ${resolved || "unknown"}\x1b[0m`);
				return null;
			}
			return null;
		},
		load(id) {
			if (id.startsWith(VIRTUAL_MODULE_PREFIX)) {
				const resolved = resolveModulePath(MBT_PREFIX + id.slice(5));
				if (resolved && fs.existsSync(resolved)) if (target === "js") return fs.readFileSync(resolved, "utf-8");
				else return `
import init from "/${path.relative(root, resolved).replace(/\\/g, "/")}?init";

export default init;
export { init };
`;
				if (errorBuffer.length > 0) printErrorBuffer();
				throw new Error(`[moonbit] Module not found: ${resolved}`);
			}
			return null;
		},
		buildStart() {
			log(`Starting moon build --target ${target}...`);
			if (!moduleInfo) moduleInfo = readModuleInfo();
			const moonProcess = spawn("moon", [
				"build",
				"--target",
				target
			], {
				cwd: root,
				stdio: [
					"ignore",
					"pipe",
					"pipe"
				],
				shell: true,
				env: {
					...process.env,
					FORCE_COLOR: "1"
				}
			});
			moonProcess.stdout?.on("data", (data) => {
				const output = data.toString();
				if (output) output.split("\n").forEach((line) => {
					if (!line.trim()) return;
					if (line.includes("Watching")) clearErrorBuffer();
					log(line);
					if (line.includes("Finished") || line.includes("Build completed") || line.includes("moon: ran")) {
						clearErrorBuffer();
						printBuildSuccess();
					}
				});
			});
			moonProcess.stderr?.on("data", (data) => {
				const output = data.toString();
				if (output) {
					if (errorBuffer.length === 0) console.log("\n\x1B[1;31m--- MoonBit Build Errors ---\x1B[0m\n");
					output.split("\n").forEach((line) => {
						if (!line) return;
						errorBuffer.push(line);
						process.stderr.write(line + "\n");
					});
				}
			});
			moonProcess.on("close", (code) => {
				log(`moon build process exited with code ${code}`);
			});
			moonProcess.on("error", (err) => {
				log(`Failed to start moon build: ${err.message}`, "error");
			});
		}
	};
};
const unplugin = /* @__PURE__ */ createUnplugin(unpluginFactory);
var src_default = unplugin;

//#endregion
export { unplugin as n, unpluginFactory as r, src_default as t };