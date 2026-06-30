import {
  COMMFLOW_CHANNELS,
  createCommflowManifest,
} from "../dist/index.js";

const manifest = createCommflowManifest();

if (manifest.name !== "commflow") {
  throw new Error(`Unexpected manifest name: ${manifest.name}`);
}

for (const channel of COMMFLOW_CHANNELS) {
  if (!manifest.channels.includes(channel)) {
    throw new Error(`Missing channel export for ${channel}`);
  }
}

console.log("commflow smoke ok");
