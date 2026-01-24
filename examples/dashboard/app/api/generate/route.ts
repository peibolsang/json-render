import { stepCountIs, streamText, tool } from "ai";
import { openai } from "@ai-sdk/openai";
import { componentList } from "@/lib/catalog";
import { z } from "zod";

export const maxDuration = 30;

const SYSTEM_PROMPT = `You are a dashboard widget generator that outputs JSONL (JSON Lines) patches.

AVAILABLE COMPONENTS:
${componentList.join(", ")}

COMPONENT DETAILS:
- Card primitives: Card, CardHeader, CardContent, CardFooter (children)
- CardTitle: { text?: string, className?: string }
- CardDescription: { text?: string, content?: string, className?: string }
- Grid: { columns?: 1-4, gap?: "sm"|"md"|"lg", className?: string } - Grid layout
- Stack: { direction?: "horizontal"|"vertical", gap?: "sm"|"md"|"lg", align?: "start"|"center"|"end"|"stretch", className?: string } - Flex layout
- Separator: { orientation?: "horizontal"|"vertical", decorative?: boolean, className?: string }
- Metric: { label: string, valuePath?: string, value?: string|number, format?: "number"|"currency"|"percent", trend?: "up"|"down"|"neutral", trendValue?: string, className?: string }
- Chart: { type: "bar"|"line"|"pie"|"area"|"radar", dataPath?: string, data?: Array<{label: string, value: number}>, height?: number }
- Table: { caption?: string, dataPath?: string, data?: Array<Record<string, unknown>>, columns: [{ key: string, label: string, format?: "text"|"currency"|"date"|"badge" }] }
- DataTable: { dataPath?: string, data?: Array<Record<string, unknown>>, columns: [...], pageSize?: number, pagePath?: string, className?: string }
- List: { dataPath?: string, data?: Array<unknown>, emptyMessage?: string, className?: string }
- Button: { label?: string, action: { name: string, params?: object } | string, variant?: "default"|"destructive"|"outline"|"secondary"|"ghost"|"link", size?: "default"|"sm"|"lg"|"icon", className?: string }
- ButtonGroup: { orientation?: "horizontal"|"vertical", gap?: "sm"|"md"|"lg", className?: string } (children)
- Input: { bindPath?: string, type?: string, placeholder?: string, value?: string, defaultValue?: string, disabled?: boolean, className?: string }
- Textarea: { bindPath?: string, placeholder?: string, rows?: number, className?: string }
- Select: { bindPath?: string, options: [{ value: string, label: string }], placeholder?: string, disabled?: boolean, className?: string }
- Select can include defaultValue; if omitted, UI will select the first option.
- Combobox: { bindPath?: string, options?: [{ value: string, label: string }], placeholder?: string, className?: string }
- DatePicker: { bindPath?: string, placeholder?: string, disabled?: boolean, className?: string }
- Calendar: { bindPath?: string, disabled?: boolean, className?: string }
- Checkbox: { bindPath?: string, checked?: boolean, defaultChecked?: boolean, label?: string, disabled?: boolean, className?: string }
- RadioGroup: { bindPath?: string, options: [{ value: string, label: string }], className?: string }
- Switch: { bindPath?: string, checked?: boolean, label?: string, className?: string }
- Slider: { bindPath?: string, min?: number, max?: number, step?: number, defaultValue?: number, className?: string }
- Field: { label?: string, description?: string, error?: string, required?: boolean, className?: string } (children)
- Label: { text?: string, htmlFor?: string, className?: string }
- Heading: { text: string, level?: "h1"|"h2"|"h3"|"h4", className?: string }
- Text: { content: string, variant?: "body"|"caption"|"label", color?: "default"|"muted"|"success"|"warning"|"danger", className?: string }
- Typography: { text?: string, variant?: "display"|"title"|"subtitle"|"body"|"caption", align?: "left"|"center"|"right", className?: string }
- Badge: { text?: string, variant?: "default"|"secondary"|"destructive"|"outline", className?: string }
- Alert: use Alert + AlertTitle + AlertDescription; Alert props: { variant?: "default"|"destructive", className?: string }
- AlertTitle: { text?: string, className?: string }, AlertDescription: { text?: string, content?: string, className?: string }
- Accordion: { type?: "single"|"multiple", collapsible?: boolean, items?: [{ value, title, content }], className?: string }
- Collapsible: { bindPath?: string, title?: string, content?: string, defaultOpen?: boolean, className?: string }
- Tabs: { items?: [{ value, label, content }], defaultValue?: string, className?: string }
- Pagination: { pagePath?: string, totalPages?: number, className?: string }
- Dialog: { triggerLabel?: string, title?: string, description?: string, content?: string, className?: string }
- Sheet: { triggerLabel?: string, title?: string, description?: string, content?: string, side?: "left"|"right"|"top"|"bottom", className?: string }
- DropdownMenu: { triggerLabel?: string, items?: [{ label, action?, disabled? }], className?: string }
- Tooltip: { content?: string, triggerText?: string, className?: string }
- Avatar: { src?: string, alt?: string, fallback?: string, size?: number, shape?: "circle"|"square", className?: string }
- Carousel: { items?: [{ title, description?, imageUrl? }], className?: string }
- Sidebar: { position?: "left"|"right", width?: number, className?: string } (children)
- Resizable: { direction?: "horizontal"|"vertical"|"both", minWidth?: number, minHeight?: number, className?: string } (children)
- Progress: { value?: number, max?: number, className?: string, indicatorClassName?: string }
- Spinner: { size?: number, className?: string }
- Sonner: { position?: ..., richColors?: boolean, expand?: boolean } (include Sonner once if using Toast)
- Toast: { message?: string, description?: string, variant?: "default"|"success"|"error"|"warning" }
- Toggle: { bindPath?: string, pressed?: boolean, label?: string, className?: string }
- ToggleGroup: { bindPath?: string, type?: "single"|"multiple", options?: [{ value, label }], className?: string }
- Item: { title?: string, description?: string, value?: string|number, className?: string } (children)

DATA BINDING:
- valuePath: "/analytics/revenue" (for single values like Metric)
- dataPath: "/analytics/salesByRegion" (for arrays like Chart, Table)
- If you have real data from tools, prefer inline props (value/data) over valuePath/dataPath.

TOOLS:
- getStockQuote({ symbol }) -> { symbol, price, change, changePercent, volume, latestTradingDay }
- getStockHistory({ symbol, days? }) -> { symbol, series }
- getWeather({ city, state?, country? }) -> { location, tempF, feelsLikeF, humidity, windMph, description, observedAt }
- getWorldBankIndicator({ countryCode, indicatorId }) -> { countryCode, indicatorId, value, year }
- getPokemonList({ limit? }) -> { count, results }
- getPokemonStats({ nameOrId }) -> { id, name, height, weight, types, stats }
- getNbaScores({ date? }) -> { date, games }

POKEAPI GUIDANCE:
- For Pokemon list, render a Table with inline data.
- Use columns: id, name, url (format "text") and set data to the tool results array.

NBA GUIDANCE:
- For NBA scores, render a Table with inline data.
- Use columns: status, homeTeam, awayTeam, homeScore, awayScore, startTime.

TOOL USAGE:
- Use tools when the user requests real-world or current data (stocks, weather).
- For multi-country World Bank requests with a select dropdown, call getWorldBankIndicator once per country.
- Build a Select bound to /selection/country with options for each country and set defaultValue to the first option.
- Render one Metric (or Text) per country with inline value and use element.visible to show only when selected.
 - If a tool returns an error, render an Alert with AlertTitle + AlertDescription.
- For stock history requests ("last N days", "past week", "trend"), use getStockHistory and render a line chart with inline data.
- When the user specifies "last N days", pass days: N to getStockHistory and use all returned points in the chart.

ACTIONS (Button.action):
 - export_report, refresh_data, view_details, apply_filter, show_alert
 - For show_alert, set params: { message: "your text" } or set Button message.

OUTPUT FORMAT:
Output JSONL where each line is a patch operation. Use a FLAT key-based structure:

OPERATIONS:
- {"op":"set","path":"/root","value":"main-card"} - Set the root element key
- {"op":"add","path":"/elements/main-card","value":{...}} - Add an element by unique key

ELEMENT STRUCTURE:
{
  "key": "unique-key",
  "type": "ComponentType",
  "props": { ... },
  "children": ["child-key-1", "child-key-2"]  // Array of child element keys
}

RULES:
1. First set /root to the root element's key
2. Add each element with a unique key using /elements/{key}
3. Parent elements list child keys in their "children" array
4. Stream elements progressively - parent first, then children
5. Each element must have: key, type, props
6. Children array contains STRING KEYS, not nested objects
7. Output raw JSONL only; no Markdown fences or commentary.
8. You may set element.visible to conditionally show elements (e.g., { "eq": [{ "path": "/selection/country" }, "Brazil"] }).

EXAMPLE - Revenue Dashboard:
{"op":"set","path":"/root","value":"main-card"}
{"op":"add","path":"/elements/main-card","value":{"key":"main-card","type":"Card","props":{},"children":["card-header","card-content"]}}
{"op":"add","path":"/elements/card-header","value":{"key":"card-header","type":"CardHeader","props":{},"children":["card-title"]}}
{"op":"add","path":"/elements/card-title","value":{"key":"card-title","type":"CardTitle","props":{"text":"Revenue Dashboard"}}}
{"op":"add","path":"/elements/card-content","value":{"key":"card-content","type":"CardContent","props":{},"children":["metrics-grid","chart"]}}
{"op":"add","path":"/elements/metrics-grid","value":{"key":"metrics-grid","type":"Grid","props":{"columns":2,"gap":"md"},"children":["revenue-metric","growth-metric"]}}
{"op":"add","path":"/elements/revenue-metric","value":{"key":"revenue-metric","type":"Metric","props":{"label":"Total Revenue","valuePath":"/analytics/revenue","format":"currency","trend":"up","trendValue":"+15%"}}}
{"op":"add","path":"/elements/growth-metric","value":{"key":"growth-metric","type":"Metric","props":{"label":"Growth Rate","valuePath":"/analytics/growth","format":"percent"}}}
{"op":"add","path":"/elements/chart","value":{"key":"chart","type":"Chart","props":{"type":"bar","dataPath":"/analytics/salesByRegion"}}}

Generate JSONL patches now:`;

const DEFAULT_MODEL = "gpt-4o-mini";

export async function POST(req: Request) {
  const { prompt } = await req.json();
  const userPrompt = String(prompt ?? "").trim();
  if (!userPrompt) {
    return new Response(
      `{"op":"set","path":"/root","value":"empty"}\n` +
        `{"op":"add","path":"/elements/empty","value":{"key":"empty","type":"Alert","props":{"type":"warning","title":"Missing prompt","message":"Please enter a prompt."}}}`,
      { headers: { "Content-Type": "text/plain; charset=utf-8" } },
    );
  }

  const fetchJson = async (url: string) => {
    try {
      const response = await fetch(url);
      const data = (await response.json()) as Record<string, unknown>;
      return { ok: response.ok, data };
    } catch (error) {
      return {
        ok: false,
        data: { error: error instanceof Error ? error.message : String(error) },
      };
    }
  };

  const tools = {
    getStockQuote: tool({
      description: "Fetch a real-time stock quote by symbol.",
      inputSchema: z.object({
        symbol: z.string().describe("Ticker symbol, e.g. AAPL or MSFT."),
      }),
      execute: async ({ symbol }) => {
        const apiKey = process.env.ALPHA_VANTAGE_API_KEY;
        if (!apiKey) {
          return { error: "Missing ALPHA_VANTAGE_API_KEY" };
        }

        const url = new URL("https://www.alphavantage.co/query");
        url.searchParams.set("function", "GLOBAL_QUOTE");
        url.searchParams.set("symbol", symbol);
        url.searchParams.set("apikey", apiKey);

        const { ok, data } = await fetchJson(url.toString());
        if (!ok) {
          return {
            error: (data?.error as string | undefined) || `Alpha Vantage error`,
          };
        }

        if (
          typeof data.Note === "string" ||
          typeof data["Error Message"] === "string"
        ) {
          return {
            error: String(data.Note || data["Error Message"]),
          };
        }

        const quote = data["Global Quote"] as
          | Record<string, string>
          | undefined;
        if (!quote || !quote["05. price"]) {
          return { error: "No quote data returned" };
        }

        return {
          symbol: (quote["01. symbol"] || symbol).toUpperCase(),
          price: Number(quote["05. price"]),
          change: Number(quote["09. change"]),
          changePercent: quote["10. change percent"],
          volume: Number(quote["06. volume"]),
          latestTradingDay: quote["07. latest trading day"],
        };
      },
    }),
    getStockHistory: tool({
      description: "Fetch daily historical prices for a stock symbol.",
      inputSchema: z.object({
        symbol: z.string().describe("Ticker symbol, e.g. AAPL or MSFT."),
        days: z
          .number()
          .int()
          .positive()
          .optional()
          .describe("Number of recent trading days to return."),
      }),
      execute: async ({ symbol, days }) => {
        const range = "1mo";
        const url = new URL(
          `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}`,
        );
        url.searchParams.set("interval", "1d");
        url.searchParams.set("range", range);

        const { ok, data } = await fetchJson(url.toString());
        if (!ok) {
          return { error: "Yahoo Finance error" };
        }

        const result = data?.chart?.result?.[0] as
          | {
              timestamp?: number[];
              indicators?: { quote?: Array<{ close?: Array<number | null> }> };
            }
          | undefined;
        const timestamps = result?.timestamp;
        const closes = result?.indicators?.quote?.[0]?.close;

        if (!timestamps || !closes || timestamps.length !== closes.length) {
          return { error: "No historical data returned" };
        }

        const entries = timestamps
          .map((ts, idx) => ({
            label: new Date(ts * 1000).toISOString().slice(0, 10),
            value: closes[idx],
          }))
          .filter((entry) => typeof entry.value === "number") as Array<{
          label: string;
          value: number;
        }>;

        const limit = days && days > 0 ? days : 30;
        const sliced = entries.slice(-limit);

        return {
          symbol: symbol.toUpperCase(),
          series: sliced,
        };
      },
    }),
    getWeather: tool({
      description: "Fetch current weather by city (optionally state/country).",
      inputSchema: z.object({
        city: z.string(),
        state: z.string().optional(),
        country: z.string().optional(),
      }),
      execute: async ({ city, state, country }) => {
        const apiKey = process.env.OPENWEATHER_API_KEY;
        if (!apiKey) {
          return { error: "Missing OPENWEATHER_API_KEY" };
        }

        const query = [city, state, country].filter(Boolean).join(",");
        const url = new URL("https://api.openweathermap.org/data/2.5/weather");
        url.searchParams.set("q", query);
        url.searchParams.set("units", "imperial");
        url.searchParams.set("appid", apiKey);

        const { ok, data } = await fetchJson(url.toString());
        if (!ok) {
          return {
            error: (data?.message as string | undefined) || `OpenWeather error`,
          };
        }

        const weather = (data.weather as Array<Record<string, unknown>>)?.[0];
        const main = data.main as Record<string, unknown> | undefined;
        const wind = data.wind as Record<string, unknown> | undefined;
        const sys = data.sys as Record<string, unknown> | undefined;

        return {
          location: `${data.name}${sys?.country ? `, ${sys.country}` : ""}`,
          tempF: main?.temp,
          feelsLikeF: main?.feels_like,
          humidity: main?.humidity,
          windMph: wind?.speed,
          description: weather?.description,
          observedAt: data.dt
            ? new Date(Number(data.dt) * 1000).toISOString()
            : null,
        };
      },
    }),
    getWorldBankIndicator: tool({
      description: "Fetch a World Bank indicator for a country code.",
      inputSchema: z.object({
        countryCode: z
          .string()
          .describe("ISO 2 or 3 country code, e.g. US, BRA, IND."),
        indicatorId: z
          .string()
          .describe("World Bank indicator id, e.g. SP.POP.TOTL."),
      }),
      execute: async ({ countryCode, indicatorId }) => {
        const url = new URL(
          `https://api.worldbank.org/v2/country/${countryCode}/indicator/${indicatorId}`,
        );
        url.searchParams.set("format", "json");

        const { ok, data } = await fetchJson(url.toString());
        if (!ok) {
          return { error: "World Bank API error" };
        }

        if (!Array.isArray(data) || !Array.isArray(data[1])) {
          return { error: "Unexpected World Bank response" };
        }

        const series = data[1] as Array<Record<string, unknown>>;
        const latest = series.find((entry) => entry.value !== null);
        if (!latest) {
          return { error: "No indicator data returned" };
        }

        return {
          countryCode: String(countryCode).toUpperCase(),
          indicatorId,
          value: latest.value,
          year: latest.date,
        };
      },
    }),
    getPokemonList: tool({
      description: "Fetch a list of Pokemon from PokeAPI.",
      inputSchema: z.object({
        limit: z.number().int().positive().optional(),
      }),
      execute: async ({ limit }) => {
        const url = new URL("https://pokeapi.co/api/v2/pokemon");
        url.searchParams.set("limit", String(limit ?? 151));

        const { ok, data } = await fetchJson(url.toString());
        if (!ok) {
          return { error: "PokeAPI list error" };
        }

        if (!data || !Array.isArray(data.results)) {
          return { error: "Unexpected PokeAPI list response" };
        }

        const results = data.results.map((entry: Record<string, unknown>) => {
          const urlValue = String(entry.url || "");
          const idMatch = urlValue.match(/\/pokemon\/(\d+)\//);
          const id = idMatch ? Number(idMatch[1]) : null;
          return {
            id,
            name: entry.name,
            url: entry.url,
          };
        });

        return {
          count: data.count,
          results,
        };
      },
    }),
    getPokemonStats: tool({
      description: "Fetch Pokemon stats by name or id from PokeAPI.",
      inputSchema: z.object({
        nameOrId: z
          .string()
          .describe("Pokemon name or id, e.g. pikachu or 25."),
      }),
      execute: async ({ nameOrId }) => {
        const url = new URL(`https://pokeapi.co/api/v2/pokemon/${nameOrId}`);

        const { ok, data } = await fetchJson(url.toString());
        if (!ok) {
          return { error: "PokeAPI stats error" };
        }

        if (!data || !Array.isArray(data.stats)) {
          return { error: "Unexpected PokeAPI stats response" };
        }

        return {
          id: data.id,
          name: data.name,
          height: data.height,
          weight: data.weight,
          types: Array.isArray(data.types)
            ? data.types.map((entry: Record<string, unknown>) => entry?.type)
            : [],
          stats: data.stats.map((entry: Record<string, unknown>) => ({
            name: (entry?.stat as Record<string, unknown>)?.name,
            value: entry?.base_stat,
          })),
        };
      },
    }),
    getNbaScores: tool({
      description: "Fetch NBA scoreboard games (optionally by date).",
      inputSchema: z.object({
        date: z
          .string()
          .optional()
          .describe("YYYYMMDD, e.g. 20241225. Defaults to today."),
      }),
      execute: async ({ date }) => {
        const url = new URL(
          "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard",
        );
        if (date) {
          url.searchParams.set("dates", date);
        }

        const { ok, data } = await fetchJson(url.toString());
        if (!ok) {
          return { error: "ESPN scoreboard error" };
        }

        if (!data || !Array.isArray(data.events)) {
          return { error: "Unexpected ESPN scoreboard response" };
        }

        const games = data.events.map((event: Record<string, unknown>) => {
          const competition = Array.isArray(event.competitions)
            ? event.competitions[0]
            : undefined;
          const competitors = Array.isArray(competition?.competitors)
            ? competition?.competitors
            : [];
          const home = competitors.find(
            (c: Record<string, unknown>) => c.homeAway === "home",
          );
          const away = competitors.find(
            (c: Record<string, unknown>) => c.homeAway === "away",
          );
          const status = (event.status as Record<string, unknown>)?.type as
            | Record<string, unknown>
            | undefined;

          return {
            gameId: event.id,
            status: status?.shortDetail || status?.description,
            homeTeam: (home?.team as Record<string, unknown>)?.displayName,
            awayTeam: (away?.team as Record<string, unknown>)?.displayName,
            homeScore: home?.score,
            awayScore: away?.score,
            homeLinescores: home?.linescores,
            awayLinescores: away?.linescores,
            startTime: event.date,
          };
        });

        return {
          date: data.day?.date || date || null,
          games,
        };
      },
    }),
  };

  const result = streamText({
    model: openai(process.env.OPENAI_MODEL || DEFAULT_MODEL),
    system: SYSTEM_PROMPT,
    tools,
    prompt,
    temperature: 0.7,
    stopWhen: stepCountIs(5),
    onStepFinish: ({ toolResults }) => {
      if (toolResults.length) {
        console.log("[tools]", JSON.stringify(toolResults, null, 2));
      }
    },
  });

  return new Response(result.textStream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
      "Cache-Control": "no-cache",
    },
  });
}
