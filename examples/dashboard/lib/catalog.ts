import { createCatalog } from "@json-render/core";
import { z } from "zod";

/**
 * Dashboard component catalog
 *
 * This defines the ONLY components that the AI can generate.
 * It acts as a guardrail - the AI cannot create arbitrary HTML/CSS.
 *
 * Note: OpenAI structured output requires all fields to be required.
 * Use .nullable() instead of .optional() for optional fields.
 */
export const dashboardCatalog = createCatalog({
  name: "dashboard",
  components: {
    // Shadcn Card primitives
    Card: {
      props: z.object({
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Card container",
    },
    CardHeader: {
      props: z.object({
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Card header container",
    },
    CardTitle: {
      props: z.object({
        className: z.string().nullable(),
        text: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Card title text",
    },
    CardDescription: {
      props: z.object({
        className: z.string().nullable(),
        text: z.string().nullable(),
        content: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Card description text",
    },
    CardContent: {
      props: z.object({
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Card content container",
    },
    CardFooter: {
      props: z.object({
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Card footer container",
    },

    // Layout Components
    Grid: {
      props: z.object({
        columns: z.number().min(1).max(4).nullable(),
        gap: z.enum(["sm", "md", "lg"]).nullable(),
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Grid layout with configurable columns",
    },
    Stack: {
      props: z.object({
        direction: z.enum(["horizontal", "vertical"]).nullable(),
        gap: z.enum(["sm", "md", "lg"]).nullable(),
        align: z.enum(["start", "center", "end", "stretch"]).nullable(),
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Flex stack for horizontal or vertical layouts",
    },
    Separator: {
      props: z.object({
        orientation: z.enum(["horizontal", "vertical"]).nullable(),
        decorative: z.boolean().nullable(),
        className: z.string().nullable(),
      }),
      description: "Shadcn separator",
    },

    // Data Display Components
    Metric: {
      props: z.object({
        label: z.string(),
        valuePath: z.string().nullable(),
        value: z.union([z.string(), z.number()]).nullable(),
        format: z.enum(["number", "currency", "percent"]).nullable(),
        trend: z.enum(["up", "down", "neutral"]).nullable(),
        trendValue: z.string().nullable(),
        className: z.string().nullable(),
      }),
      description: "Display a single metric with optional trend indicator",
    },
    Chart: {
      props: z.object({
        type: z.enum(["bar", "line", "pie", "area", "radar"]),
        dataPath: z.string().nullable(),
        data: z
          .array(
            z.object({
              label: z.string(),
              value: z.number(),
            }),
          )
          .nullable(),
        height: z.number().nullable(),
      }),
      description: "Display a chart from array data",
    },
    Table: {
      props: z.object({
        caption: z.string().nullable(),
        dataPath: z.string().nullable(),
        data: z.array(z.record(z.any())).nullable(),
        columns: z.array(
          z.object({
            key: z.string(),
            label: z.string(),
            format: z.enum(["text", "currency", "date", "badge"]).nullable(),
          }),
        ),
      }),
      description: "Display tabular data",
    },
    List: {
      props: z.object({
        dataPath: z.string().nullable(),
        data: z.array(z.any()).nullable(),
        emptyMessage: z.string().nullable(),
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Render a list from array data",
    },

    // Shadcn primitives
    Button: {
      props: z.object({
        label: z.string().nullable(),
        variant: z
          .enum([
            "default",
            "destructive",
            "outline",
            "secondary",
            "ghost",
            "link",
          ])
          .nullable(),
        size: z.enum(["default", "sm", "lg", "icon"]).nullable(),
        asChild: z.boolean().nullable(),
        className: z.string().nullable(),
        action: z.union([
          z.string(),
          z.object({
            name: z.string(),
            params: z.record(z.unknown()).nullable(),
          }),
        ]),
        message: z.string().nullable(),
        disabled: z.boolean().nullable(),
        type: z.string().nullable(),
      }),
      description: "Shadcn Button with action support",
    },
    Badge: {
      props: z.object({
        text: z.string().nullable(),
        variant: z
          .enum(["default", "secondary", "destructive", "outline"])
          .nullable(),
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Shadcn badge",
    },
    Alert: {
      props: z.object({
        variant: z.enum(["default", "destructive"]).nullable(),
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Shadcn alert container",
    },
    AlertTitle: {
      props: z.object({
        className: z.string().nullable(),
        text: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Shadcn alert title",
    },
    AlertDescription: {
      props: z.object({
        className: z.string().nullable(),
        text: z.string().nullable(),
        content: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Shadcn alert description",
    },
    Input: {
      props: z.object({
        bindPath: z.string().nullable(),
        type: z.string().nullable(),
        placeholder: z.string().nullable(),
        value: z.string().nullable(),
        defaultValue: z.string().nullable(),
        disabled: z.boolean().nullable(),
        className: z.string().nullable(),
      }),
      description: "Shadcn input (optionally bound to data)",
    },
    Select: {
      props: z.object({
        bindPath: z.string().nullable(),
        options: z.array(
          z.object({
            value: z.string(),
            label: z.string(),
          }),
        ),
        placeholder: z.string().nullable(),
        defaultValue: z.string().nullable(),
        disabled: z.boolean().nullable(),
        className: z.string().nullable(),
      }),
      description: "Shadcn select (optionally bound to data)",
    },
    DatePicker: {
      props: z.object({
        bindPath: z.string().nullable(),
        placeholder: z.string().nullable(),
        disabled: z.boolean().nullable(),
        className: z.string().nullable(),
      }),
      description: "Shadcn date picker (optionally bound to data)",
    },
    Calendar: {
      props: z.object({
        bindPath: z.string().nullable(),
        disabled: z.boolean().nullable(),
        className: z.string().nullable(),
      }),
      description: "Inline calendar (optionally bound to data)",
    },
    Textarea: {
      props: z.object({
        bindPath: z.string().nullable(),
        placeholder: z.string().nullable(),
        rows: z.number().nullable(),
        className: z.string().nullable(),
      }),
      description: "Textarea input (optionally bound to data)",
    },
    Checkbox: {
      props: z.object({
        bindPath: z.string().nullable(),
        checked: z.boolean().nullable(),
        defaultChecked: z.boolean().nullable(),
        label: z.string().nullable(),
        disabled: z.boolean().nullable(),
        className: z.string().nullable(),
      }),
      description: "Checkbox input",
    },
    RadioGroup: {
      props: z.object({
        bindPath: z.string().nullable(),
        options: z.array(
          z.object({
            value: z.string(),
            label: z.string(),
          }),
        ),
        className: z.string().nullable(),
      }),
      description: "Radio group input",
    },
    Switch: {
      props: z.object({
        bindPath: z.string().nullable(),
        checked: z.boolean().nullable(),
        label: z.string().nullable(),
        className: z.string().nullable(),
      }),
      description: "Switch toggle",
    },
    Slider: {
      props: z.object({
        bindPath: z.string().nullable(),
        min: z.number().nullable(),
        max: z.number().nullable(),
        step: z.number().nullable(),
        defaultValue: z.number().nullable(),
        className: z.string().nullable(),
      }),
      description: "Slider control",
    },
    Combobox: {
      props: z.object({
        bindPath: z.string().nullable(),
        options: z
          .array(
            z.object({
              value: z.string(),
              label: z.string(),
            }),
          )
          .nullable(),
        placeholder: z.string().nullable(),
        className: z.string().nullable(),
      }),
      description: "Combobox (datalist input)",
    },
    Field: {
      props: z.object({
        label: z.string().nullable(),
        description: z.string().nullable(),
        error: z.string().nullable(),
        required: z.boolean().nullable(),
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Form field wrapper with label and helper text",
    },
    Label: {
      props: z.object({
        text: z.string().nullable(),
        htmlFor: z.string().nullable(),
        className: z.string().nullable(),
      }),
      description: "Form label",
    },

    // Navigation & Containers
    Accordion: {
      props: z.object({
        type: z.enum(["single", "multiple"]).nullable(),
        collapsible: z.boolean().nullable(),
        items: z
          .array(
            z.object({
              value: z.string(),
              title: z.string(),
              content: z.string(),
            }),
          )
          .nullable(),
        className: z.string().nullable(),
      }),
      description: "Accordion with items",
    },
    Collapsible: {
      props: z.object({
        bindPath: z.string().nullable(),
        title: z.string().nullable(),
        content: z.string().nullable(),
        defaultOpen: z.boolean().nullable(),
        className: z.string().nullable(),
      }),
      description: "Collapsible content",
    },
    Tabs: {
      props: z.object({
        items: z
          .array(
            z.object({
              value: z.string(),
              label: z.string(),
              content: z.string(),
            }),
          )
          .nullable(),
        defaultValue: z.string().nullable(),
        className: z.string().nullable(),
      }),
      description: "Tabbed interface",
    },
    Pagination: {
      props: z.object({
        pagePath: z.string().nullable(),
        totalPages: z.number().nullable(),
        className: z.string().nullable(),
      }),
      description: "Pagination controls",
    },
    Sidebar: {
      props: z.object({
        position: z.enum(["left", "right"]).nullable(),
        width: z.number().nullable(),
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Sidebar container",
    },
    Resizable: {
      props: z.object({
        direction: z.enum(["horizontal", "vertical", "both"]).nullable(),
        minWidth: z.number().nullable(),
        minHeight: z.number().nullable(),
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Resizable container",
    },
    ButtonGroup: {
      props: z.object({
        orientation: z.enum(["horizontal", "vertical"]).nullable(),
        gap: z.enum(["sm", "md", "lg"]).nullable(),
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Group of buttons",
    },

    // Data & Feedback
    Progress: {
      props: z.object({
        value: z.number().nullable(),
        max: z.number().nullable(),
        className: z.string().nullable(),
        indicatorClassName: z.string().nullable(),
      }),
      description: "Progress bar",
    },
    Spinner: {
      props: z.object({
        size: z.number().nullable(),
        className: z.string().nullable(),
      }),
      description: "Loading spinner",
    },
    Sonner: {
      props: z.object({
        position: z
          .enum([
            "top-left",
            "top-right",
            "bottom-left",
            "bottom-right",
            "top-center",
            "bottom-center",
          ])
          .nullable(),
        richColors: z.boolean().nullable(),
        expand: z.boolean().nullable(),
      }),
      description: "Toast provider (Sonner)",
    },
    Toast: {
      props: z.object({
        message: z.string().nullable(),
        description: z.string().nullable(),
        variant: z.enum(["default", "success", "error", "warning"]).nullable(),
      }),
      description: "Trigger a toast notification",
    },

    // Data tables
    DataTable: {
      props: z.object({
        dataPath: z.string().nullable(),
        data: z.array(z.record(z.any())).nullable(),
        columns: z.array(
          z.object({
            key: z.string(),
            label: z.string(),
            format: z.enum(["text", "currency", "date", "badge"]).nullable(),
          }),
        ),
        pageSize: z.number().nullable(),
        pagePath: z.string().nullable(),
        className: z.string().nullable(),
      }),
      description: "Data table with optional pagination",
    },

    // Overlay & Menus
    Dialog: {
      props: z.object({
        triggerLabel: z.string().nullable(),
        title: z.string().nullable(),
        description: z.string().nullable(),
        content: z.string().nullable(),
        className: z.string().nullable(),
      }),
      description: "Dialog modal",
    },
    Sheet: {
      props: z.object({
        triggerLabel: z.string().nullable(),
        title: z.string().nullable(),
        description: z.string().nullable(),
        content: z.string().nullable(),
        side: z.enum(["left", "right", "top", "bottom"]).nullable(),
        className: z.string().nullable(),
      }),
      description: "Sheet (side panel)",
    },
    DropdownMenu: {
      props: z.object({
        triggerLabel: z.string().nullable(),
        items: z
          .array(
            z.object({
              label: z.string(),
              action: z.string().nullable(),
              disabled: z.boolean().nullable(),
            }),
          )
          .nullable(),
        className: z.string().nullable(),
      }),
      description: "Dropdown menu",
    },
    Tooltip: {
      props: z.object({
        content: z.string().nullable(),
        triggerText: z.string().nullable(),
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Tooltip",
    },

    // Media
    Avatar: {
      props: z.object({
        src: z.string().nullable(),
        alt: z.string().nullable(),
        fallback: z.string().nullable(),
        size: z.number().nullable(),
        shape: z.enum(["circle", "square"]).nullable(),
        className: z.string().nullable(),
      }),
      description: "Avatar image",
    },
    Carousel: {
      props: z.object({
        items: z
          .array(
            z.object({
              title: z.string(),
              description: z.string().nullable(),
              imageUrl: z.string().nullable(),
            }),
          )
          .nullable(),
        className: z.string().nullable(),
      }),
      description: "Horizontal carousel of cards",
    },

    // Toggles
    Toggle: {
      props: z.object({
        bindPath: z.string().nullable(),
        pressed: z.boolean().nullable(),
        label: z.string().nullable(),
        className: z.string().nullable(),
      }),
      description: "Toggle button",
    },
    ToggleGroup: {
      props: z.object({
        bindPath: z.string().nullable(),
        type: z.enum(["single", "multiple"]).nullable(),
        options: z
          .array(
            z.object({
              value: z.string(),
              label: z.string(),
            }),
          )
          .nullable(),
        className: z.string().nullable(),
      }),
      description: "Toggle group",
    },
    Item: {
      props: z.object({
        title: z.string().nullable(),
        description: z.string().nullable(),
        value: z.union([z.string(), z.number()]).nullable(),
        className: z.string().nullable(),
      }),
      hasChildren: true,
      description: "Labeled item row",
    },

    // Typography
    Heading: {
      props: z.object({
        text: z.string(),
        level: z.enum(["h1", "h2", "h3", "h4"]).nullable(),
        className: z.string().nullable(),
      }),
      description: "Section heading",
    },
    Text: {
      props: z.object({
        content: z.string(),
        variant: z.enum(["body", "caption", "label"]).nullable(),
        color: z
          .enum(["default", "muted", "success", "warning", "danger"])
          .nullable(),
        className: z.string().nullable(),
      }),
      description: "Text paragraph",
    },
    Typography: {
      props: z.object({
        text: z.string().nullable(),
        variant: z
          .enum(["display", "title", "subtitle", "body", "caption"])
          .nullable(),
        align: z.enum(["left", "center", "right"]).nullable(),
        className: z.string().nullable(),
      }),
      description: "Typography block",
    },

    // Special Components
    Empty: {
      props: z.object({
        title: z.string(),
        description: z.string().nullable(),
        action: z.string().nullable(),
        actionLabel: z.string().nullable(),
      }),
      description: "Empty state placeholder",
    },
  },
  actions: {
    export_report: { description: "Export the current dashboard to PDF" },
    refresh_data: { description: "Refresh all metrics and charts" },
    view_details: { description: "View detailed information" },
    apply_filter: { description: "Apply the current filter settings" },
    show_alert: { description: "Show a browser alert message" },
  },
  validation: "strict",
});

// Export the component list for the AI prompt
export const componentList = dashboardCatalog.componentNames as string[];
