// Stubs .css and next/font/google when running Node/tsx verification scripts outside Next.js.
const Module = require("node:module");
require.extensions[".css"] = (m) => {
  m.exports = new Proxy({}, { get: (_t, key) => (key === "__esModule" ? false : String(key)) });
};
const origLoad = Module._load;
Module._load = function (request) {
  if (request === "next/font/google") {
    return new Proxy({}, { get: () => () => ({ className: "", variable: "" }) });
  }
  return origLoad.apply(this, arguments);
};
