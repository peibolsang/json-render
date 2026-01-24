"use client";

import { useState, useCallback } from "react";
import {
  DataProvider,
  ActionProvider,
  VisibilityProvider,
  useUIStream,
  Renderer,
} from "@json-render/react";
import { componentRegistry } from "@/components/ui";

const INITIAL_DATA = {};

const ACTION_HANDLERS = {
  export_report: () => alert("Exporting report..."),
  refresh_data: () => alert("Refreshing data..."),
  view_details: (params: Record<string, unknown>) =>
    alert(`Details: ${JSON.stringify(params)}`),
  apply_filter: () => alert("Applying filters..."),
  show_alert: (params?: { message?: string; text?: string }) =>
    alert(params?.message || params?.text || "Hello from the button!"),
};

function DashboardContent() {
  const [prompt, setPrompt] = useState("");
  const { tree, isStreaming, error, send, clear } = useUIStream({
    api: "/api/generate",
    onError: (err) => console.error("Generation error:", err),
  });

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!prompt.trim()) return;
      await send(prompt);
    },
    [prompt, send],
  );

  const examples = [
    "US total population",
    "Brazil GDP current USD",
    "Germany CO2 emissions per capita",
    "Japan life expectancy",
    "India internet users %",
    "Weather in Toronto",
    "GWRE stock",
    "GWRE stock for the last 5 days as a line chart",
    "Pokemon list (first 151)",
    "Pikachu stats",
    "Bulbasur stats as a radar chart",
  ];

  const hasElements = tree && Object.keys(tree.elements).length > 0;

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        padding: "32px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 24,
        overflow: "hidden",
      }}
    >
      <div style={{ flexShrink: 0 }}>
        <h1
          style={{
            margin: 0,
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          UI Generator Demo
        </h1>
        <p
          style={{
            margin: "8px 0 0",
            color: "var(--muted-foreground)",
            fontSize: 14,
          }}
        >
          Generate components dynamically from the catalog, using real data.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: 24,
          flex: 1,
          minHeight: 0,
          alignItems: "stretch",
        }}
      >
        <aside
          style={{
            width: "25%",
            minWidth: 260,
            display: "flex",
            flexDirection: "column",
            gap: 16,
            overflowY: "auto",
            flexShrink: 0,
          }}
        >
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want..."
              disabled={isStreaming}
              rows={8}
              style={{
                width: "100%",
                resize: "vertical",
                padding: "12px 14px",
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                color: "var(--foreground)",
                fontSize: 15,
                outline: "none",
              }}
            />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button
                type="submit"
                disabled={isStreaming || !prompt.trim()}
                style={{
                  padding: "10px 18px",
                  background: !prompt.trim()
                    ? "var(--muted-foreground)"
                    : "var(--trusted-blue)",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "var(--radius)",
                  fontSize: 15,
                  fontWeight: 500,
                  opacity: isStreaming ? 0.85 : 1,
                }}
              >
                {isStreaming ? "Generating..." : "Go"}
              </button>
              {hasElements && (
                <button
                  type="button"
                  onClick={clear}
                  style={{
                    padding: "10px 16px",
                    background: "var(--confident-gold)",
                    color: "var(--solid-black)",
                    border: "1px solid var(--confident-gold)",
                    borderRadius: "var(--radius)",
                    fontSize: 15,
                  }}
                >
                  Clear
                </button>
              )}
            </div>
          </form>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {examples.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setPrompt(ex)}
                style={{
                  padding: "6px 10px",
                  background: "var(--card)",
                  color: "var(--muted-foreground)",
                  border: "1px solid var(--border)",
                  borderRadius: "999px",
                  fontSize: 12,
                }}
              >
                {ex}
              </button>
            ))}
          </div>

          {error && (
            <div
              style={{
                padding: 12,
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                color: "#ef4444",
                fontSize: 13,
              }}
            >
              {error.message}
            </div>
          )}
        </aside>

        <section
          style={{
            width: "75%",
            flex: 1,
            padding: 24,
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            overflow: "hidden",
          }}
        >
          {!hasElements && !isStreaming ? (
            <div
              style={{
                textAlign: "center",
                padding: "60px 20px",
                color: "var(--muted-foreground)",
              }}
            >
              <p style={{ margin: 0 }}>Enter a prompt to generate a widget</p>
            </div>
          ) : tree ? (
            <Renderer
              tree={tree}
              registry={componentRegistry}
              loading={isStreaming}
            />
          ) : null}
        </section>
      </div>

      {hasElements && (
        <details style={{ marginTop: 24 }}>
          <summary
            style={{ cursor: "pointer", fontSize: 14, color: "var(--muted)" }}
          >
            View JSON
          </summary>
          <pre
            style={{
              marginTop: 8,
              padding: 16,
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              overflow: "auto",
              fontSize: 12,
              color: "var(--muted)",
            }}
          >
            {JSON.stringify(tree, null, 2)}
          </pre>
        </details>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <DataProvider initialData={INITIAL_DATA}>
      <VisibilityProvider>
        <ActionProvider handlers={ACTION_HANDLERS}>
          <DashboardContent />
        </ActionProvider>
      </VisibilityProvider>
    </DataProvider>
  );
}
