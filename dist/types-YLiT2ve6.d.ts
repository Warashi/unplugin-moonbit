//#region src/types.d.ts
interface Options {
  /**
   * Root directory of the MoonBit project (where moon.mod.json is located)
   * @default process.cwd()
   */
  root?: string;
  /**
   * Build mode: "release" or "debug"
   * @default "release"
   */
  mode?: "release" | "debug";
  /**
   * Build target: "js", "wasm", or "wasm-gc"
   * @default "js"
   */
  target?: "js" | "wasm" | "wasm-gc";
  /**
   * Whether to show MoonBit build logs
   * @default true
   */
  showLogs?: boolean;
}
//#endregion
export { Options };