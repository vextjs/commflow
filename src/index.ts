export const COMMFLOW_CHANNELS = [
  "request",
  "sse",
  "rpc",
  "socket",
] as const;

export type CommflowChannel = (typeof COMMFLOW_CHANNELS)[number];

export interface CommflowChannelDescriptor {
  name: CommflowChannel;
  streaming: boolean;
  bidirectional: boolean;
  primaryUse: string;
}

export interface CommflowManifest {
  name: "commflow";
  focus: "framework-agnostic";
  primaryIntegration: "vextjs";
  plannedReplacement: "vext/app.fetch";
  channels: readonly CommflowChannel[];
  descriptors: readonly CommflowChannelDescriptor[];
}

const CHANNEL_DESCRIPTORS: readonly CommflowChannelDescriptor[] = [
  {
    name: "request",
    streaming: false,
    bidirectional: false,
    primaryUse:
      "Outbound HTTP request orchestration with timeout, retry, tracing, and proxy hooks.",
  },
  {
    name: "sse",
    streaming: true,
    bidirectional: false,
    primaryUse:
      "Server-sent event streams for one-way realtime delivery with shared lifecycle control.",
  },
  {
    name: "rpc",
    streaming: true,
    bidirectional: true,
    primaryUse:
      "Procedure-style service-to-service communication with typed contracts and transport adapters.",
  },
  {
    name: "socket",
    streaming: true,
    bidirectional: true,
    primaryUse:
      "Long-lived duplex channels for event-driven coordination and session-aware message exchange.",
  },
];

export function createCommflowManifest(): CommflowManifest {
  return {
    name: "commflow",
    focus: "framework-agnostic",
    primaryIntegration: "vextjs",
    plannedReplacement: "vext/app.fetch",
    channels: COMMFLOW_CHANNELS,
    descriptors: CHANNEL_DESCRIPTORS,
  };
}

export default createCommflowManifest;
