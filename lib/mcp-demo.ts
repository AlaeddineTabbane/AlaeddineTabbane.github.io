/**
 * A small, self-contained model of a scoped MCP server, used by the demo on
 * the Navoy case study. Everything here is illustrative: the tool names, the
 * scope mapping and the data are invented for the demo.
 */

export type Scope = 'owner' | 'editor' | 'viewer';
export type Token = Scope | 'unknown';
export const TOKENS: Token[] = ['owner', 'editor', 'viewer', 'unknown'];

export const PROTOCOL_VERSION = '2025-06-18';

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

export interface DemoTool {
  name: string;
  /** Written as a trigger ("call this when…"), because a model reads it to decide. */
  description: string;
  scopes: Scope[];
  properties: Record<string, { type: string; format?: string }>;
  required: string[];
  sampleArgs: { [key: string]: Json };
  /** What the tool returns for `sampleArgs`: a shaped result, or an error written as an instruction. */
  sample: { ok: true; data: Json } | { ok: false; message: string };
}

const SEARCH: Scope[] = ['owner', 'editor', 'viewer'];
const TRIP: Scope[] = ['owner', 'editor'];
const FULL: Scope[] = ['owner'];

export const TOOLS: DemoTool[] = [
  {
    name: 'search_hotels',
    description: 'Call this when the user has a destination and dates and needs hotel availability. Returns the best options with a nightly price.',
    scopes: SEARCH,
    properties: { city: { type: 'string' }, check_in: { type: 'string', format: 'date' }, check_out: { type: 'string', format: 'date' }, guests: { type: 'integer' } },
    required: ['city', 'check_in', 'check_out'],
    sampleArgs: { city: 'Lisbon', check_in: '2027-03-12', check_out: '2027-03-15', guests: 2 },
    sample: {
      ok: true,
      data: {
        results: [
          { id: 'htl_8841', name: 'Miradouro Azul Rooms', area: 'Alfama', rating: 4.6, price_per_night: '142 EUR', free_cancellation: true },
          { id: 'htl_2207', name: 'Baixa Riverside Suites', area: 'Baixa', rating: 4.4, price_per_night: '118 EUR', free_cancellation: true },
          { id: 'htl_5310', name: 'Jardim Estrela House', area: 'Estrela', rating: 4.7, price_per_night: '163 EUR', free_cancellation: false },
        ],
        note: 'Top 3 of 212 matches by rating and price. Call get_hotel_details with an id for rooms and cancellation terms.',
      },
    },
  },
  {
    name: 'get_hotel_details',
    description: 'Call this after search_hotels, when the user asks about one specific hotel: rooms, amenities or cancellation terms.',
    scopes: SEARCH,
    properties: { hotel_id: { type: 'string' } },
    required: ['hotel_id'],
    sampleArgs: { hotel_id: 'htl_8841' },
    sample: {
      ok: true,
      data: {
        id: 'htl_8841', name: 'Miradouro Azul Rooms', area: 'Alfama', rating: 4.6,
        rooms: [
          { type: 'Double, city view', price_per_night: '142 EUR', free_cancellation_until: '2027-03-09' },
          { type: 'Suite, river view', price_per_night: '198 EUR', free_cancellation_until: '2027-03-09' },
        ],
        amenities: ['breakfast included', 'air conditioning', 'no parking'],
      },
    },
  },
  {
    name: 'search_flights',
    description: 'Call this when the user has an origin, a destination and a departure date and needs flight options.',
    scopes: SEARCH,
    properties: { origin: { type: 'string' }, destination: { type: 'string' }, date: { type: 'string', format: 'date' }, allow_stops: { type: 'boolean' } },
    required: ['origin', 'destination', 'date'],
    sampleArgs: { origin: 'TUN', destination: 'LIS', date: '2027-03-12', allow_stops: false },
    sample: { ok: false, message: 'No direct flights from TUN to LIS on 2027-03-12. Retry with allow_stops=true, or try a date within 2 days of it.' },
  },
  {
    name: 'search_activities',
    description: 'Call this when the user wants things to do at a destination on given dates.',
    scopes: SEARCH,
    properties: { city: { type: 'string' }, date: { type: 'string', format: 'date' }, interest: { type: 'string' } },
    required: ['city', 'date'],
    sampleArgs: { city: 'Lisbon', date: '2027-03-13', interest: 'food' },
    sample: {
      ok: true,
      data: {
        results: [
          { id: 'act_301', name: 'Alfama food walk', duration: '3h', price: '65 EUR', rating: 4.8 },
          { id: 'act_117', name: 'Pastry workshop', duration: '2h', price: '48 EUR', rating: 4.7 },
        ],
        note: 'Top 2 of 37 matches. Call get_activity_details with an id for the meeting point and schedule.',
      },
    },
  },
  {
    name: 'get_activity_details',
    description: 'Call this after search_activities, when the user asks about one activity: schedule, meeting point or price.',
    scopes: SEARCH,
    properties: { activity_id: { type: 'string' } },
    required: ['activity_id'],
    sampleArgs: { activity_id: 'act_301' },
    sample: {
      ok: true,
      data: { id: 'act_301', name: 'Alfama food walk', duration: '3h', price: '65 EUR', starts: ['10:00', '17:30'], meeting_point: 'Largo das Portas do Sol', group_size: 'up to 10' },
    },
  },
  {
    name: 'create_itinerary',
    description: 'Call this once the user has confirmed a destination and dates and wants a new trip plan.',
    scopes: FULL,
    properties: { destination: { type: 'string' }, start: { type: 'string', format: 'date' }, end: { type: 'string', format: 'date' }, travellers: { type: 'integer' } },
    required: ['destination', 'start', 'end'],
    sampleArgs: { destination: 'Lisbon', start: '2027-03-12', end: '2027-03-15', travellers: 2 },
    sample: { ok: true, data: { trip_id: 'trip_4c2e', destination: 'Lisbon', days: 4, items: 0, note: 'Empty trip created. Add items with add_itinerary_item.' } },
  },
  {
    name: 'get_itinerary',
    description: 'Call this before changing a trip, to read its current days and items.',
    scopes: TRIP,
    properties: { trip_id: { type: 'string' } },
    required: ['trip_id'],
    sampleArgs: { trip_id: 'trip_4c2e' },
    sample: {
      ok: true,
      data: {
        trip_id: 'trip_4c2e', destination: 'Lisbon',
        days: [
          { day: 1, date: '2027-03-12', items: [{ id: 'itm_1', type: 'hotel', name: 'Miradouro Azul Rooms' }] },
          { day: 2, date: '2027-03-13', items: [{ id: 'itm_2', type: 'activity', name: 'Alfama food walk', at: '10:00' }] },
          { day: 3, date: '2027-03-14', items: [] },
        ],
      },
    },
  },
  {
    name: 'add_itinerary_item',
    description: 'Call this when the user wants to add a hotel, a flight or an activity to a specific day of a trip.',
    scopes: TRIP,
    properties: { trip_id: { type: 'string' }, day: { type: 'integer' }, item_ref: { type: 'string' }, at: { type: 'string' } },
    required: ['trip_id', 'day', 'item_ref'],
    sampleArgs: { trip_id: 'trip_4c2e', day: 3, item_ref: 'act_117', at: '15:00' },
    sample: { ok: true, data: { added: { id: 'itm_3', type: 'activity', name: 'Pastry workshop', day: 3, at: '15:00' }, day_total: '48 EUR' } },
  },
  {
    name: 'update_itinerary_item',
    description: 'Call this when the user wants to move an existing item to another day or time.',
    scopes: TRIP,
    properties: { trip_id: { type: 'string' }, item_id: { type: 'string' }, day: { type: 'integer' }, at: { type: 'string' } },
    required: ['trip_id', 'item_id'],
    sampleArgs: { trip_id: 'trip_4c2e', item_id: 'itm_2', day: 2, at: '17:30' },
    sample: { ok: true, data: { updated: { id: 'itm_2', name: 'Alfama food walk', day: 2, at: '17:30' }, conflicts: [] } },
  },
  {
    name: 'remove_itinerary_item',
    description: 'Call this when the user wants to drop an item from a trip.',
    scopes: TRIP,
    properties: { trip_id: { type: 'string' }, item_id: { type: 'string' } },
    required: ['trip_id', 'item_id'],
    sampleArgs: { trip_id: 'trip_4c2e', item_id: 'itm_3' },
    sample: { ok: true, data: { removed: 'itm_3', remaining_items: 2 } },
  },
];

export type Action = { kind: 'initialize' } | { kind: 'list' } | { kind: 'call'; tool: string };
export type Outcome = 'initialize' | 'list' | 'callOk' | 'callToolError' | 'callHidden' | 'unauthorized';

export interface Exchange {
  request: { headers: string[]; body: Json };
  response: { status: string; body: Json };
  outcome: Outcome;
}

/** The tools a token may see. An unknown token sees nothing. */
export function visibleTools(token: Token): DemoTool[] {
  if (token === 'unknown') return [];
  return TOOLS.filter((t) => t.scopes.includes(token));
}

function requestBody(action: Action): { [key: string]: Json } {
  if (action.kind === 'initialize') {
    return { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: PROTOCOL_VERSION, capabilities: {}, clientInfo: { name: 'trip-agent', version: '1.0.0' } } };
  }
  if (action.kind === 'list') return { jsonrpc: '2.0', id: 2, method: 'tools/list' };
  const tool = TOOLS.find((t) => t.name === action.tool);
  return { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: action.tool, arguments: tool ? tool.sampleArgs : {} } };
}

/** Answers one request the way the server would for the given token. */
export function simulate(token: Token, action: Action): Exchange {
  const body = requestBody(action);
  const id = body.id as number;
  const request = {
    headers: ['POST /demo HTTP/1.1', `Authorization: Bearer demo_${token}_••••••••`, 'Content-Type: application/json'],
    body,
  };

  // Fail closed: an unrecognized token gets nothing, whatever it asks for.
  if (token === 'unknown') {
    return {
      request,
      response: { status: '401 Unauthorized', body: { jsonrpc: '2.0', id: null, error: { code: -32001, message: 'Unauthorized' } } },
      outcome: 'unauthorized',
    };
  }

  if (action.kind === 'initialize') {
    return {
      request,
      response: {
        status: '200 OK',
        body: { jsonrpc: '2.0', id, result: { protocolVersion: PROTOCOL_VERSION, capabilities: { tools: { listChanged: false } }, serverInfo: { name: 'travel-mcp-demo', version: '1.0.0' } } },
      },
      outcome: 'initialize',
    };
  }

  const visible = visibleTools(token);

  if (action.kind === 'list') {
    return {
      request,
      response: {
        status: '200 OK',
        body: {
          jsonrpc: '2.0', id,
          result: { tools: visible.map((t) => ({ name: t.name, description: t.description, inputSchema: { type: 'object', properties: t.properties, required: t.required } })) },
        },
      },
      outcome: 'list',
    };
  }

  const tool = visible.find((t) => t.name === action.tool);
  // A tool outside the scope is answered exactly like a tool that does not exist.
  if (!tool) {
    return {
      request,
      response: { status: '200 OK', body: { jsonrpc: '2.0', id, error: { code: -32602, message: `Unknown tool: ${action.tool}` } } },
      outcome: 'callHidden',
    };
  }

  if (!tool.sample.ok) {
    return {
      request,
      response: { status: '200 OK', body: { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: tool.sample.message }], isError: true } } },
      outcome: 'callToolError',
    };
  }

  return {
    request,
    response: { status: '200 OK', body: { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(tool.sample.data) }], structuredContent: tool.sample.data, isError: false } } },
    outcome: 'callOk',
  };
}
