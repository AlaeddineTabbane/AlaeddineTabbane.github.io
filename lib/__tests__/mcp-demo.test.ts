import { describe, it, expect } from 'vitest';
import { PROTOCOL_VERSION, TOOLS, simulate, visibleTools } from '../mcp-demo';

type Body = { id: number | null; result?: Record<string, unknown>; error?: { code: number; message: string } };
const body = (x: ReturnType<typeof simulate>) => x.response.body as unknown as Body;

describe('MCP demo model', () => {
  it('has 10 uniquely named tools, each with a "call this when" description', () => {
    expect(TOOLS).toHaveLength(10);
    expect(new Set(TOOLS.map((t) => t.name)).size).toBe(10);
    for (const t of TOOLS) expect(t.description, t.name).toMatch(/^Call this /);
  });

  it('every required argument is declared and present in the sample call', () => {
    for (const t of TOOLS) {
      for (const key of t.required) {
        expect(Object.keys(t.properties), t.name).toContain(key);
        expect(Object.keys(t.sampleArgs), t.name).toContain(key);
      }
    }
  });

  it('filters the tool list by scope', () => {
    expect(visibleTools('owner')).toHaveLength(10);
    expect(visibleTools('viewer').map((t) => t.name)).toEqual(['search_hotels', 'get_hotel_details', 'search_flights', 'search_activities', 'get_activity_details']);
    expect(visibleTools('editor').map((t) => t.name)).not.toContain('create_itinerary');
    expect(visibleTools('editor')).toHaveLength(9);
    expect(visibleTools('unknown')).toEqual([]);
  });

  it('a narrower scope never sees a tool a wider scope cannot', () => {
    const names = (s: 'owner' | 'editor' | 'viewer') => visibleTools(s).map((t) => t.name);
    for (const n of names('viewer')) expect(names('editor')).toContain(n);
    for (const n of names('editor')) expect(names('owner')).toContain(n);
  });

  it('negotiates the protocol version on initialize', () => {
    const x = simulate('viewer', { kind: 'initialize' });
    expect(x.outcome).toBe('initialize');
    expect(body(x).result).toMatchObject({ protocolVersion: PROTOCOL_VERSION });
  });

  it('tools/list returns only what the token may call', () => {
    const x = simulate('viewer', { kind: 'list' });
    const tools = body(x).result!.tools as { name: string; inputSchema: { required: string[] } }[];
    expect(tools.map((t) => t.name)).toEqual(visibleTools('viewer').map((t) => t.name));
    expect(tools[0].inputSchema.required).toEqual(['city', 'check_in', 'check_out']);
  });

  it('answers a tool outside the scope exactly like a tool that does not exist', () => {
    const hidden = simulate('viewer', { kind: 'call', tool: 'create_itinerary' });
    const missing = simulate('viewer', { kind: 'call', tool: 'no_such_tool' });
    expect(hidden.outcome).toBe('callHidden');
    expect(body(hidden).error).toEqual({ code: -32602, message: 'Unknown tool: create_itinerary' });
    expect(body(missing).error!.code).toBe(body(hidden).error!.code);
    expect(hidden.response.status).toBe(missing.response.status);
  });

  it('returns a shaped result for an allowed call', () => {
    const x = simulate('editor', { kind: 'call', tool: 'get_itinerary' });
    expect(x.outcome).toBe('callOk');
    expect(body(x).result).toMatchObject({ isError: false, structuredContent: { trip_id: 'trip_4c2e' } });
  });

  it('reports "nothing found" as a tool error that says what to try next', () => {
    const x = simulate('viewer', { kind: 'call', tool: 'search_flights' });
    expect(x.outcome).toBe('callToolError');
    const result = body(x).result as { isError: boolean; content: { text: string }[] };
    expect(result.isError).toBe(true);
    expect(result.content[0].text).toMatch(/Retry with/);
  });

  it('fails closed: an unknown token gets 401 for every request', () => {
    for (const action of [{ kind: 'initialize' }, { kind: 'list' }, { kind: 'call', tool: 'search_hotels' }] as const) {
      const x = simulate('unknown', action);
      expect(x.outcome).toBe('unauthorized');
      expect(x.response.status).toBe('401 Unauthorized');
      expect(body(x).result).toBeUndefined();
    }
  });

  it('never prints a real-looking credential', () => {
    expect(simulate('owner', { kind: 'list' }).request.headers[1]).toBe('Authorization: Bearer demo_owner_••••••••');
  });
});
