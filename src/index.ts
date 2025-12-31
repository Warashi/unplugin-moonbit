import { spawn, type ChildProcess } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";

import type { UnpluginFactory, UnpluginOptions } from 'unplugin'
import type { Options } from './types'
import { createUnplugin } from 'unplugin'

interface ModuleInfo {
  name: string;
  source: string;
}

const MBT_PREFIX = "mbt:";
const VIRTUAL_MODULE_PREFIX = "\0mbt:";

export const unpluginFactory: UnpluginFactory<Options | undefined> = options => {
  const {
    root = process.cwd(),
    watch: watchOption,
    mode = "release",
    target = "js",
    showLogs = true,
  } = options ?? {};

  let moduleInfo: ModuleInfo | null = null;

  const buildDir = path.join(root, "target", target, mode, "build");
  const fileExt = target === "js" ? ".js" : ".wasm";
  return {
    name: "unplugin-moonbit",
  } satisfies UnpluginOptions;
}

export const unplugin = /* #__PURE__ */ createUnplugin(unpluginFactory)

export default unplugin
