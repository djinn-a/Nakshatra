import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { NextRequest, NextResponse } from "next/server";
import { buildMcpCorsHeaders } from "@/lib/mcp/mcp-auth-policy";
import { createMcpError, MCP_ALLOWED_METHODS } from "@/lib/mcp/mcp-errors";
import { authenticateMcpRequest } from "@/lib/mcp/server/authenticate-mcp";
import { createNakshatraMcpServer } from "@/lib/mcp/server/create-mcp-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 262_144;
const cors = (req?: NextRequest) =>
  buildMcpCorsHeaders(process.env.MCP_ALLOWED_ORIGINS, req?.headers.get("origin"));
const jsonErr = (status: number, headers: Record<string, string>, code: "INVALID_INPUT" | "INTERNAL_ERROR", msg: string, hint: string, retry = false) =>
  NextResponse.json({ error: createMcpError(code, msg, hint, retry) }, { status, headers });
const methodNotAllowed = (req: NextRequest) =>
  jsonErr(405, { ...cors(req), Allow: MCP_ALLOWED_METHODS }, "INVALID_INPUT", "Only stateless POST and OPTIONS are supported on /api/mcp.", "Send JSON-RPC 2.0 POST requests.");

export const OPTIONS = async (req: NextRequest) => new NextResponse(null, { status: 204, headers: cors(req) });
export const GET = methodNotAllowed;
export const DELETE = methodNotAllowed;

export async function POST(req: NextRequest) {
  const headersOut = cors(req);
  const auth = await authenticateMcpRequest(req);
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: 401, headers: headersOut });
  if (Number(req.headers.get("content-length") ?? "0") > MAX_BYTES) {
    return jsonErr(413, headersOut, "INVALID_INPUT", "Request body exceeds 256 KB limit.", "Reduce payload size.");
  }
  let parsedBody: unknown;
  try { parsedBody = await req.json(); } catch {
    return jsonErr(400, headersOut, "INVALID_INPUT", "Malformed JSON request body.", "Send a valid JSON-RPC 2.0 payload.");
  }
  const server = createNakshatraMcpServer({ ownerId: auth.ownerId, origin: req.nextUrl.origin });
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  try {
    await server.connect(transport);
    const res = await transport.handleRequest(req, { parsedBody });
    const headers = new Headers(res.headers);
    for (const [k, v] of Object.entries(headersOut)) headers.set(k, v);
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  } catch {
    return jsonErr(500, headersOut, "INTERNAL_ERROR", "MCP request processing failed.", "Retry or inspect server logs.", true);
  } finally {
    await server.close().catch(() => {});
  }
}
