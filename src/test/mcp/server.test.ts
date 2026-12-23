import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { createMcpServer } from "../../mcp/index.js";
import { Store } from "../../core/store.js";

const EXPECTED_TOOLS = [
  "area_create",
  "area_delete",
  "area_list",
  "project_complete",
  "project_create",
  "project_delete",
  "project_list",
  "project_show",
  "search",
  "todo_add",
  "todo_cancel",
  "todo_complete",
  "todo_delete",
  "todo_list",
  "todo_reopen",
  "todo_reorder",
  "todo_update",
  "undo",
  "view_inbox",
  "view_today",
  "view_upcoming",
];

async function connectClient(): Promise<Client> {
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await createMcpServer().connect(serverTransport);
  const client = new Client({ name: "test", version: "0.0.0" });
  await client.connect(clientTransport);
  return client;
}

function textOf(result: Awaited<ReturnType<Client["callTool"]>>): string {
  const content = result.content as Array<{ type: string; text: string }>;
  return content.map((c) => c.text).join("\n");
}

describe("MCP server", () => {
  // The global store lives under $HOME, so point HOME at a throwaway dir
  // to keep tests away from the real ~/.tada.
  const realHome = process.env.HOME;
  const realMode = Store.defaultMode;
  let fakeHome: string;

  beforeEach(async () => {
    fakeHome = await mkdtemp(join(tmpdir(), "tada-mcp-test-"));
    process.env.HOME = fakeHome;
    Store.defaultMode = "global";
  });

  afterEach(async () => {
    process.env.HOME = realHome;
    Store.defaultMode = realMode;
    await rm(fakeHome, { recursive: true, force: true });
  });

  it("lists every tool", async () => {
    const client = await connectClient();
    const { tools } = await client.listTools();
    const names = tools.map((t) => t.name).sort();
    expect(names).toEqual(EXPECTED_TOOLS);
    for (const tool of tools) {
      expect(tool.description).toBeTruthy();
    }
  });

  it("adds a todo and lists it back", async () => {
    const client = await connectClient();
    const added = await client.callTool({
      name: "todo_add",
      arguments: { title: "Water the plants" },
    });
    expect(added.isError).toBeFalsy();

    const listed = await client.callTool({ name: "todo_list", arguments: {} });
    expect(textOf(listed)).toContain("Water the plants");
  });
});
