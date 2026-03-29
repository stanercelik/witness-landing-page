import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();

const patches = [
  {
    file: "node_modules/next/dist/server/app-render/entry-base.js",
    search: `let SegmentViewNode = ()=>null;
let SegmentViewStateNode = ()=>null;
if (process.env.NODE_ENV === 'development') {
    const mod = require('../../next-devtools/userspace/app/segment-explorer-node');
    SegmentViewNode = mod.SegmentViewNode;
    SegmentViewStateNode = mod.SegmentViewStateNode;
}`,
    replace: `let SegmentViewNode = ()=>null;
let SegmentViewStateNode = ()=>null;
if (process.env.NODE_ENV === 'development') {
    // Local workaround: skip Next.js segment explorer wiring in dev to avoid
    // a React Client Manifest mismatch introduced by Next 15.5.x devtools.
}`,
  },
  {
    file: "node_modules/next/dist/esm/server/app-render/entry-base.js",
    search: `let SegmentViewNode = ()=>null;
let SegmentViewStateNode = ()=>null;
if (process.env.NODE_ENV === 'development') {
    const mod = require('../../next-devtools/userspace/app/segment-explorer-node');
    SegmentViewNode = mod.SegmentViewNode;
    SegmentViewStateNode = mod.SegmentViewStateNode;
}`,
    replace: `let SegmentViewNode = ()=>null;
let SegmentViewStateNode = ()=>null;
if (process.env.NODE_ENV === 'development') {
    // Local workaround: skip Next.js segment explorer wiring in dev to avoid
    // a React Client Manifest mismatch introduced by Next 15.5.x devtools.
}`,
  },
  {
    file: "node_modules/next/dist/client/components/layout-router.js",
    search: `        if (process.env.NODE_ENV !== 'production') {
            const { SegmentStateProvider } = require('../../next-devtools/userspace/app/segment-explorer-node');
            child = /*#__PURE__*/ (0, _jsxruntime.jsxs)(SegmentStateProvider, {
                children: [
                    child,
                    segmentViewBoundaries
                ]
            }, stateKey);
        }`,
    replace: `        if (process.env.NODE_ENV !== 'production') {
            // Local workaround: disable Next.js segment explorer wrapping in dev.
        }`,
  },
  {
    file: "node_modules/next/dist/esm/client/components/layout-router.js",
    search: `        if (process.env.NODE_ENV !== 'production') {
            const { SegmentStateProvider } = require('../../next-devtools/userspace/app/segment-explorer-node');
            child = /*#__PURE__*/ _jsxs(SegmentStateProvider, {
                children: [
                    child,
                    segmentViewBoundaries
                ]
            }, stateKey);
        }`,
    replace: `        if (process.env.NODE_ENV !== 'production') {
            // Local workaround: disable Next.js segment explorer wrapping in dev.
        }`,
  },
];

let changed = 0;

for (const patch of patches) {
  const filePath = path.join(root, patch.file);
  const original = await readFile(filePath, "utf8");

  if (original.includes(patch.replace)) {
    continue;
  }

  if (!original.includes(patch.search)) {
    throw new Error(`Patch target not found in ${patch.file}`);
  }

  const updated = original.replace(patch.search, patch.replace);
  await writeFile(filePath, updated, "utf8");
  changed += 1;
}

if (changed > 0) {
  console.log(`[patch-next-devtools] Applied ${changed} Next.js devtools patch${changed === 1 ? "" : "es"}.`);
} else {
  console.log("[patch-next-devtools] Patches already applied.");
}
