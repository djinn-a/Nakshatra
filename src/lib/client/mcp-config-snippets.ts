export type McpClientId = "cursor" | "claude" | "antigravity";

export interface McpClientTab {
  id: McpClientId;
  label: string;
  configPath: string;
}

export const MCP_CLIENT_TABS: readonly McpClientTab[] = [
  { id: "cursor", label: "Cursor", configPath: ".cursor/mcp.json" },
  { id: "claude", label: "Claude", configPath: "claude_desktop_config.json / .mcp.json" },
  { id: "antigravity", label: "Antigravity", configPath: "mcp_config.json" },
];

export function buildMcpClientConfig(client: McpClientId, endpointUrl: string, tokenPlaceholder: string): string {
  const headers = { Authorization: `Bearer ${tokenPlaceholder}` };
  if (client === "antigravity") {
    return JSON.stringify({ mcpServers: { "nakshatra-studio": { serverUrl: endpointUrl, headers } } }, null, 2);
  }
  if (client === "claude") {
    return JSON.stringify({ mcpServers: { "nakshatra-studio": { type: "http", url: endpointUrl, headers } } }, null, 2);
  }
  return JSON.stringify({ mcpServers: { "nakshatra-studio": { url: endpointUrl, headers } } }, null, 2);
}
