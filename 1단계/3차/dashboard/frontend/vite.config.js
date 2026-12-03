import { fileURLToPath } from 'node:url';
import path from 'node:path';
// Optional reuse of an existing dependency installation; otherwise use package.json.
const shared = process.env.FACE_SHARED_FRONTEND;
const core = process.env.ASTRYX_CORE_ROOT;
const alias = [];
if (core) alias.push({find:'@astryxdesign/core/Button',replacement:path.join(core,'dist/Button/Button.js')});
if (shared) for (const name of ['react-dom','react']) alias.push({find:name,replacement:path.join(shared,'node_modules',name)});
if (shared) alias.push({find:/^three\/addons\//,replacement:path.join(shared,'node_modules/three/examples/jsm/')},{find:/^three$/,replacement:path.join(shared,'node_modules/three/build/three.module.js')});
export default {root:fileURLToPath(new URL('./',import.meta.url)),resolve:{alias},build:{chunkSizeWarningLimit:700}};
