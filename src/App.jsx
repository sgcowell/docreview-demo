import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#0d1117",
  surface: "#161b22",
  surfaceLight: "#1c2129",
  border: "#30363d",
  borderLight: "#484f58",
  text: "#e6edf3",
  textSecondary: "#8b949e",
  textMuted: "#6e7681",
  accent: "#58a6ff",
  accentHover: "#79c0ff",
  green: "#238636",
  greenBg: "rgba(46, 160, 67, 0.15)",
  greenText: "#3fb950",
  red: "#da3633",
  redBg: "rgba(248, 81, 73, 0.15)",
  redText: "#f85149",
  orange: "#d29922",
  orangeBg: "rgba(210, 153, 34, 0.15)",
  purple: "#8957e5",
  purpleBg: "rgba(137, 87, 229, 0.15)",
};

const AgentDot = () => (
  <span
    style={{
      display: "inline-block",
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: COLORS.purple,
      marginRight: 6,
      animation: "pulse 2s infinite",
    }}
  />
);

const Badge = ({ children, color = COLORS.accent, bg = "rgba(88,166,255,0.15)" }) => (
  <span
    style={{
      fontSize: 11,
      fontWeight: 600,
      padding: "2px 8px",
      borderRadius: 12,
      color,
      background: bg,
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </span>
);

const Avatar = ({ name, size = 28 }) => {
  const colors = ["#58a6ff", "#8957e5", "#3fb950", "#d29922", "#f78166", "#da3633"];
  const idx = name.charCodeAt(0) % colors.length;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: colors[idx],
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.42,
        fontWeight: 700,
        color: "#fff",
        flexShrink: 0,
      }}
    >
      {name[0].toUpperCase()}
    </div>
  );
};

const Button = ({ children, primary, small, onClick, style: s = {}, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    style={{
      padding: small ? "4px 12px" : "8px 16px",
      fontSize: small ? 12 : 13,
      fontWeight: 600,
      borderRadius: 6,
      border: primary ? "none" : `1px solid ${COLORS.border}`,
      background: disabled
        ? COLORS.surfaceLight
        : primary
        ? COLORS.green
        : COLORS.surface,
      color: disabled ? COLORS.textMuted : primary ? "#fff" : COLORS.text,
      cursor: disabled ? "default" : "pointer",
      transition: "all 0.15s",
      ...s,
    }}
  >
    {children}
  </button>
);

const DASHBOARD_DATA = [
  {
    id: 1,
    title: "Caching Layer Design",
    repo: "platform/core-services",
    pr: 342,
    author: "Sarah Chen",
    role: "Reviewer",
    status: "Changes Requested",
    statusColor: COLORS.orange,
    statusBg: COLORS.orangeBg,
    updated: "2h ago",
    comments: 7,
    docs: 1,
    agentStatus: null,
  },
  {
    id: 2,
    title: "Auth Service Migration RFC",
    repo: "platform/auth",
    pr: 128,
    author: "Marcus Johnson",
    role: "Approver",
    status: "Ready for Review",
    statusColor: COLORS.accent,
    statusBg: "rgba(88,166,255,0.15)",
    updated: "45m ago",
    comments: 0,
    docs: 2,
    agentStatus: null,
  },
  {
    id: 3,
    title: "Data Pipeline Architecture",
    repo: "data/pipelines",
    pr: 89,
    author: "You",
    role: "Author",
    status: "In Review",
    statusColor: COLORS.greenText,
    statusBg: COLORS.greenBg,
    updated: "1h ago",
    comments: 4,
    docs: 1,
    agentStatus: "Addressing comments...",
  },
  {
    id: 4,
    title: "Observability Standards",
    repo: "platform/sre",
    pr: 56,
    author: "Priya Patel",
    role: "Informed",
    status: "Approved",
    statusColor: COLORS.greenText,
    statusBg: COLORS.greenBg,
    updated: "1d ago",
    comments: 12,
    docs: 3,
    agentStatus: null,
  },
];

const DOC_CONTENT = [
  {
    id: "h1",
    type: "heading",
    level: 1,
    text: "Caching Layer Design",
    changed: false,
  },
  {
    id: "meta",
    type: "meta",
    text: "Author: Sarah Chen  |  Status: Draft  |  Last updated: March 24, 2026",
    changed: false,
  },
  {
    id: "h2-overview",
    type: "heading",
    level: 2,
    text: "Overview",
    changed: false,
  },
  {
    id: "p1",
    type: "paragraph",
    text: "This document proposes a unified caching layer for our core services platform. Currently, each service implements its own caching strategy, leading to inconsistent behavior, cache stampedes during deployments, and significant operational overhead. The proposed solution introduces a shared caching abstraction backed by Redis Cluster with automatic failover and circuit breaking.",
    changed: false,
  },
  {
    id: "h2-goals",
    type: "heading",
    level: 2,
    text: "Goals",
    changed: false,
  },
  {
    id: "list1",
    type: "list",
    items: [
      "Reduce p99 latency for cached reads to <5ms",
      "Provide a consistent API across all services",
      "Support automatic cache invalidation on data mutations",
      "Enable gradual rollout with per-service opt-in",
    ],
    changed: false,
  },
  {
    id: "h2-arch",
    type: "heading",
    level: 2,
    text: "Architecture",
    changed: false,
  },
  {
    id: "p2",
    type: "paragraph",
    text: "The caching layer sits between the service application layer and the data access layer. It intercepts read queries, checks the cache, and returns cached results when available. On cache miss, it delegates to the underlying data source, caches the result, and returns it to the caller.",
    changed: "modified",
    oldText:
      "The caching layer sits between the service layer and the database. It intercepts queries and returns cached results when available.",
    wordDiffs: [
      { type: "same", text: "The caching layer sits between the service " },
      { type: "added", text: "application " },
      { type: "same", text: "layer and the " },
      { type: "removed", text: "database" },
      { type: "added", text: "data access layer" },
      { type: "same", text: ". It intercepts " },
      { type: "removed", text: "queries" },
      { type: "added", text: "read queries, checks the cache," },
      { type: "same", text: " and returns cached results when available." },
      {
        type: "added",
        text: " On cache miss, it delegates to the underlying data source, caches the result, and returns it to the caller.",
      },
    ],
  },
  {
    id: "h2-invalidation",
    type: "heading",
    level: 2,
    text: "Cache Invalidation Strategy",
    changed: "added",
  },
  {
    id: "p3",
    type: "paragraph",
    text: "We use an event-driven invalidation model. When a write operation completes, the service publishes an invalidation event to a shared message bus (Kafka). The caching layer subscribes to relevant topics and evicts affected keys. This decouples write paths from cache management and supports cross-service invalidation.",
    changed: "added",
  },
  {
    id: "p4",
    type: "paragraph",
    text: 'For time-sensitive data, we also support TTL-based expiration as a safety net. Default TTLs are configured per entity type, with overrides available at the service level. The combination of event-driven invalidation and TTL expiration follows a "belt and suspenders" approach to cache freshness.',
    changed: "added",
    hasComment: true,
  },
  {
    id: "h2-perf",
    type: "heading",
    level: 2,
    text: "Performance Considerations",
    changed: false,
  },
  {
    id: "p5",
    type: "paragraph",
    text: "Redis Cluster provides horizontal scaling with automatic sharding across nodes. We provision 6 nodes (3 primary, 3 replica) with 32GB memory each, giving us 96GB of effective cache capacity. Based on current data access patterns, this covers approximately 85% of hot-path queries.",
    changed: "modified",
    oldText:
      "We will use a single Redis instance with 64GB of memory.",
    hasComment: true,
  },
];

const COMMENTS = [
  {
    id: 1,
    blockId: "p4",
    author: "Alex Kim",
    time: "2h ago",
    body: 'What happens during the window between a write and the invalidation event propagating? Could we serve stale data? Might be worth documenting the consistency guarantee \u2014 is this "eventual consistency within X ms" or something else?',
    replies: [
      {
        author: "Sarah Chen",
        time: "1h ago",
        body: "Good catch. Typical propagation latency is <50ms via Kafka. I'll add a section on consistency guarantees.",
      },
    ],
  },
  {
    id: 2,
    blockId: "p5",
    author: "Jordan Lee",
    time: "3h ago",
    body: "The move from single instance to Redis Cluster is a big upgrade. Have we load-tested this configuration? I'd like to see benchmark numbers before we commit to the node count.",
    replies: [],
  },
];

function Dashboard({ onOpenReview, onNewDoc }) {
  return (
    <div style={{ padding: "32px 40px", maxWidth: 1100, margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 32,
        }}
      >
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: COLORS.text, margin: 0 }}>
            My Documents
          </h1>
          <p style={{ color: COLORS.textSecondary, fontSize: 14, margin: "6px 0 0" }}>
            4 documents across 3 repositories
          </p>
        </div>
        <Button primary onClick={onNewDoc}>
          + New Document
        </Button>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {["All (4)", "Needs My Review (2)", "Authored (1)", "Informed (1)"].map(
          (label, i) => (
            <button
              key={label}
              style={{
                padding: "6px 14px",
                fontSize: 13,
                borderRadius: 20,
                border: `1px solid ${i === 0 ? COLORS.accent : COLORS.border}`,
                background: i === 0 ? "rgba(88,166,255,0.12)" : "transparent",
                color: i === 0 ? COLORS.accent : COLORS.textSecondary,
                cursor: "pointer",
              }}
            >
              {label}
            </button>
          )
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {DASHBOARD_DATA.map((doc) => (
          <div
            key={doc.id}
            onClick={() => doc.id === 1 && onOpenReview()}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "16px 20px",
              background: COLORS.surface,
              borderRadius: 8,
              cursor: doc.id === 1 ? "pointer" : "default",
              border: `1px solid ${COLORS.border}`,
              marginBottom: 8,
              transition: "border-color 0.15s",
            }}
            onMouseEnter={(e) => {
              if (doc.id === 1) e.currentTarget.style.borderColor = COLORS.borderLight;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = COLORS.border;
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: COLORS.text,
                  }}
                >
                  {doc.title}
                </span>
                <Badge color={doc.statusColor} bg={doc.statusBg}>
                  {doc.status}
                </Badge>
                {doc.agentStatus && (
                  <Badge color={COLORS.purple} bg={COLORS.purpleBg}>
                    <AgentDot />
                    {doc.agentStatus}
                  </Badge>
                )}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  fontSize: 12,
                  color: COLORS.textSecondary,
                }}
              >
                <span>{doc.repo}</span>
                <span>#{doc.pr}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Avatar name={doc.author} size={16} />
                  {doc.author}
                </span>
                <span>
                  {doc.docs} doc{doc.docs > 1 ? "s" : ""}
                </span>
                {doc.comments > 0 && <span>{doc.comments} comments</span>}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <Badge
                color={
                  doc.role === "Author"
                    ? COLORS.purple
                    : doc.role === "Approver"
                    ? COLORS.greenText
                    : doc.role === "Informed"
                    ? COLORS.textSecondary
                    : COLORS.accent
                }
                bg={
                  doc.role === "Author"
                    ? COLORS.purpleBg
                    : doc.role === "Approver"
                    ? COLORS.greenBg
                    : doc.role === "Informed"
                    ? "rgba(139,148,158,0.12)"
                    : "rgba(88,166,255,0.12)"
                }
              >
                {doc.role}
              </Badge>
              <span style={{ fontSize: 12, color: COLORS.textMuted, minWidth: 50, textAlign: "right" }}>
                {doc.updated}
              </span>
            </div>
          </div>
        ))}
      </div>
      {DASHBOARD_DATA.some(d => d.id === 1) && (
        <p style={{ fontSize: 12, color: COLORS.textMuted, textAlign: "center", marginTop: 20 }}>
          Click "Caching Layer Design" to see the review experience
        </p>
      )}
    </div>
  );
}

function ReviewView({ onBack, onOpenAgent }) {
  const [viewMode, setViewMode] = useState("rendered");
  const [showChanges, setShowChanges] = useState(true);
  const [activeComment, setActiveComment] = useState(null);
  const [showReviewPanel, setShowReviewPanel] = useState(false);

  const tocItems = DOC_CONTENT.filter((b) => b.type === "heading" && b.level === 2);

  const renderBlock = (block) => {
    const isChanged = block.changed && showChanges;
    const bgColor =
      isChanged && block.changed === "added"
        ? COLORS.greenBg
        : isChanged && block.changed === "modified"
        ? "rgba(88,166,255,0.08)"
        : "transparent";
    const borderLeft =
      isChanged && block.changed === "added"
        ? `3px solid ${COLORS.greenText}`
        : isChanged && block.changed === "modified"
        ? `3px solid ${COLORS.accent}`
        : "3px solid transparent";
    const comment = COMMENTS.find((c) => c.blockId === block.id);

    const blockEl = (
      <div
        key={block.id}
        style={{
          background: bgColor,
          borderLeft,
          padding: block.type === "heading" ? "8px 16px" : "10px 16px",
          marginBottom: block.type === "heading" && block.level === 2 ? 4 : 2,
          marginTop: block.type === "heading" && block.level === 2 ? 28 : 0,
          borderRadius: 4,
          cursor: "pointer",
          position: "relative",
          transition: "background 0.15s",
        }}
        onClick={(e) => {
          e.stopPropagation();
          setActiveComment(activeComment === block.id ? null : block.id);
        }}
        onMouseEnter={(e) => {
          if (!isChanged) e.currentTarget.style.background = "rgba(88,166,255,0.04)";
        }}
        onMouseLeave={(e) => {
          if (!isChanged) e.currentTarget.style.background = "transparent";
        }}
      >
        {block.type === "heading" && block.level === 1 && (
          <h1 style={{ fontSize: 28, fontWeight: 700, color: COLORS.text, margin: 0 }}>
            {block.text}
          </h1>
        )}
        {block.type === "heading" && block.level === 2 && (
          <h2
            style={{
              fontSize: 20,
              fontWeight: 600,
              color: COLORS.text,
              margin: 0,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            {block.text}
            {block.changed === "added" && showChanges && (
              <span style={{ fontSize: 11, color: COLORS.greenText, fontWeight: 500 }}>NEW</span>
            )}
          </h2>
        )}
        {block.type === "meta" && (
          <p style={{ fontSize: 13, color: COLORS.textMuted, margin: 0, fontStyle: "italic" }}>
            {block.text}
          </p>
        )}
        {block.type === "paragraph" && (
          <div>
            {block.changed === "modified" && showChanges && block.wordDiffs ? (
              <p style={{ fontSize: 15, lineHeight: 1.7, color: COLORS.text, margin: 0 }}>
                {block.wordDiffs.map((wd, i) => (
                  <span
                    key={i}
                    style={{
                      background:
                        wd.type === "added"
                          ? COLORS.greenBg
                          : wd.type === "removed"
                          ? COLORS.redBg
                          : "none",
                      textDecoration: wd.type === "removed" ? "line-through" : "none",
                      color:
                        wd.type === "added"
                          ? COLORS.greenText
                          : wd.type === "removed"
                          ? COLORS.redText
                          : COLORS.text,
                      borderRadius: 2,
                      padding: wd.type !== "same" ? "1px 2px" : 0,
                    }}
                  >
                    {wd.text}
                  </span>
                ))}
              </p>
            ) : (
              <p style={{ fontSize: 15, lineHeight: 1.7, color: COLORS.text, margin: 0 }}>
                {block.text}
              </p>
            )}
          </div>
        )}
        {block.type === "list" && (
          <ul style={{ margin: 0, paddingLeft: 24, listStyle: "disc" }}>
            {block.items.map((item, i) => (
              <li
                key={i}
                style={{
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: COLORS.text,
                  marginBottom: 4,
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        )}
        {comment && (
          <div
            style={{
              position: "absolute",
              right: -12,
              top: 8,
              width: 24,
              height: 24,
              borderRadius: "50%",
              background: COLORS.accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 700,
              color: "#fff",
              boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
            }}
          >
            {1 + comment.replies.length}
          </div>
        )}
      </div>
    );

    return (
      <div key={block.id}>
        {blockEl}
        {activeComment === block.id && comment && (
          <div
            style={{
              margin: "4px 0 12px 20px",
              padding: 16,
              background: COLORS.surfaceLight,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 8,
            }}
          >
            <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
              <Avatar name={comment.author} size={28} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.text }}>
                    {comment.author}
                  </span>
                  <span style={{ fontSize: 12, color: COLORS.textMuted }}>{comment.time}</span>
                </div>
                <p style={{ fontSize: 14, color: COLORS.text, lineHeight: 1.6, margin: 0 }}>
                  {comment.body}
                </p>
              </div>
            </div>
            {comment.replies.map((reply, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 10,
                  marginTop: 12,
                  paddingTop: 12,
                  borderTop: `1px solid ${COLORS.border}`,
                }}
              >
                <Avatar name={reply.author} size={24} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.text }}>
                      {reply.author}
                    </span>
                    <span style={{ fontSize: 12, color: COLORS.textMuted }}>{reply.time}</span>
                  </div>
                  <p style={{ fontSize: 14, color: COLORS.text, lineHeight: 1.6, margin: 0 }}>
                    {reply.body}
                  </p>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${COLORS.border}` }}>
              <input
                placeholder="Reply..."
                style={{
                  width: "100%",
                  padding: "8px 12px",
                  fontSize: 13,
                  background: COLORS.bg,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 6,
                  color: COLORS.text,
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: "flex", height: "calc(100vh - 57px)" }}>
      {/* TOC Sidebar */}
      <div
        style={{
          width: 220,
          borderRight: `1px solid ${COLORS.border}`,
          padding: "20px 16px",
          flexShrink: 0,
          overflowY: "auto",
        }}
      >
        <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted, marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>
          Contents
        </div>
        {tocItems.map((item) => (
          <div
            key={item.id}
            style={{
              fontSize: 13,
              padding: "6px 10px",
              borderRadius: 6,
              color: COLORS.textSecondary,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 2,
            }}
          >
            {item.changed === "added" && showChanges && (
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.greenText, flexShrink: 0 }} />
            )}
            {item.text}
          </div>
        ))}

        <div
          style={{
            borderTop: `1px solid ${COLORS.border}`,
            marginTop: 20,
            paddingTop: 16,
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted, marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>
            Files in PR
          </div>
          <div
            style={{
              fontSize: 13,
              padding: "6px 10px",
              borderRadius: 6,
              background: "rgba(88,166,255,0.08)",
              color: COLORS.accent,
              marginBottom: 4,
              cursor: "pointer",
            }}
          >
            docs/caching.md
          </div>
          <div
            style={{
              fontSize: 13,
              padding: "6px 10px",
              borderRadius: 6,
              color: COLORS.textMuted,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            config/cache.yaml
            <span style={{ fontSize: 10, color: COLORS.textMuted }}>&#8599;</span>
          </div>
          <div
            style={{
              fontSize: 13,
              padding: "6px 10px",
              borderRadius: 6,
              color: COLORS.textMuted,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            src/cache/client.go
            <span style={{ fontSize: 10, color: COLORS.textMuted }}>&#8599;</span>
          </div>
          <p style={{ fontSize: 11, color: COLORS.textMuted, padding: "4px 10px", margin: 0 }}>
            Non-doc files open in GitHub
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        {/* Toolbar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "10px 24px",
            borderBottom: `1px solid ${COLORS.border}`,
            background: COLORS.surface,
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {["Rendered", "Raw Diff"].map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode === "Rendered" ? "rendered" : "raw")}
                style={{
                  padding: "5px 14px",
                  fontSize: 13,
                  borderRadius: 6,
                  border: "none",
                  background:
                    (mode === "Rendered" && viewMode === "rendered") ||
                    (mode === "Raw Diff" && viewMode === "raw")
                      ? "rgba(88,166,255,0.15)"
                      : "transparent",
                  color:
                    (mode === "Rendered" && viewMode === "rendered") ||
                    (mode === "Raw Diff" && viewMode === "raw")
                      ? COLORS.accent
                      : COLORS.textSecondary,
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                {mode}
              </button>
            ))}
            <div
              style={{
                width: 1,
                height: 20,
                background: COLORS.border,
                margin: "0 4px",
              }}
            />
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                color: COLORS.textSecondary,
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={showChanges}
                onChange={() => setShowChanges(!showChanges)}
                style={{ accentColor: COLORS.accent }}
              />
              Show changes
            </label>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Button small onClick={onOpenAgent}>
              <span style={{ marginRight: 4 }}>&#9733;</span> Ask Agent
            </Button>
            <Button small primary onClick={() => setShowReviewPanel(!showReviewPanel)}>
              Submit Review
            </Button>
          </div>
        </div>

        {/* Change summary bar */}
        {showChanges && viewMode === "rendered" && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "8px 24px",
              background: COLORS.surfaceLight,
              borderBottom: `1px solid ${COLORS.border}`,
              fontSize: 12,
              color: COLORS.textSecondary,
              flexShrink: 0,
            }}
          >
            <span>
              <span style={{ color: COLORS.greenText, fontWeight: 600 }}>+3</span> added
            </span>
            <span>
              <span style={{ color: COLORS.accent, fontWeight: 600 }}>2</span> modified
            </span>
            <span>
              <span style={{ color: COLORS.redText, fontWeight: 600 }}>0</span> removed
            </span>
            <span style={{ color: COLORS.textMuted }}>|</span>
            <span>2 comments, 1 unresolved</span>
          </div>
        )}

        {/* Review panel */}
        {showReviewPanel && (
          <div
            style={{
              margin: "16px 24px 0",
              padding: 20,
              background: COLORS.surfaceLight,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 8,
              flexShrink: 0,
            }}
          >
            <textarea
              placeholder="Leave a review summary..."
              style={{
                width: "100%",
                height: 70,
                padding: 12,
                fontSize: 14,
                background: COLORS.bg,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 6,
                color: COLORS.text,
                resize: "none",
                outline: "none",
                boxSizing: "border-box",
                marginBottom: 12,
              }}
            />
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <Button small onClick={() => setShowReviewPanel(false)}>
                Cancel
              </Button>
              <Button small style={{ borderColor: COLORS.orange, color: COLORS.orange }}>
                Request Changes
              </Button>
              <Button small primary>
                Approve
              </Button>
            </div>
          </div>
        )}

        {/* Document body */}
        {viewMode === "rendered" ? (
          <div style={{ padding: "24px 40px 80px", maxWidth: 780, margin: "0 auto", width: "100%" }}>
            {DOC_CONTENT.map(renderBlock)}
          </div>
        ) : (
          <div
            style={{
              padding: "16px 24px",
              fontFamily: "'SF Mono', 'Fira Code', monospace",
              fontSize: 13,
              lineHeight: 1.6,
              whiteSpace: "pre",
              color: COLORS.text,
            }}
          >
            <div style={{ color: COLORS.textMuted, marginBottom: 8 }}>
              {"--- a/docs/caching.md"}
            </div>
            <div style={{ color: COLORS.textMuted, marginBottom: 16 }}>
              {"+++ b/docs/caching.md"}
            </div>
            <div style={{ color: COLORS.textMuted }}>{"@@ -12,7 +12,11 @@ ## Architecture"}</div>
            <div>{" "}</div>
            <div style={{ background: COLORS.redBg, color: COLORS.redText, padding: "0 8px" }}>
              {
                "-The caching layer sits between the service layer and the database."
              }
            </div>
            <div style={{ background: COLORS.redBg, color: COLORS.redText, padding: "0 8px" }}>
              {
                "-It intercepts queries and returns cached results when available."
              }
            </div>
            <div style={{ background: COLORS.greenBg, color: COLORS.greenText, padding: "0 8px" }}>
              {
                "+The caching layer sits between the service application layer and"
              }
            </div>
            <div style={{ background: COLORS.greenBg, color: COLORS.greenText, padding: "0 8px" }}>
              {
                "+the data access layer. It intercepts read queries, checks the"
              }
            </div>
            <div style={{ background: COLORS.greenBg, color: COLORS.greenText, padding: "0 8px" }}>
              {
                "+cache, and returns cached results when available. On cache miss,"
              }
            </div>
            <div style={{ background: COLORS.greenBg, color: COLORS.greenText, padding: "0 8px" }}>
              {
                "+it delegates to the underlying data source, caches the result,"
              }
            </div>
            <div style={{ background: COLORS.greenBg, color: COLORS.greenText, padding: "0 8px" }}>
              {"+and returns it to the caller."}
            </div>
            <div>{" "}</div>
            <div style={{ color: COLORS.textMuted, marginTop: 16 }}>
              {"@@ -19,0 +24,14 @@"}
            </div>
            <div style={{ background: COLORS.greenBg, color: COLORS.greenText, padding: "0 8px" }}>
              {"+## Cache Invalidation Strategy"}
            </div>
            <div style={{ background: COLORS.greenBg, color: COLORS.greenText, padding: "0 8px" }}>
              {"+"}
            </div>
            <div style={{ background: COLORS.greenBg, color: COLORS.greenText, padding: "0 8px" }}>
              {"+We use an event-driven invalidation model. When a write operation"}
            </div>
            <div style={{ background: COLORS.greenBg, color: COLORS.greenText, padding: "0 8px" }}>
              {"+completes, the service publishes an invalidation event to a shared"}
            </div>
            <div style={{ background: COLORS.greenBg, color: COLORS.greenText, padding: "0 8px" }}>
              {"+message bus (Kafka)..."}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AgentView({ onBack, context }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [phase, setPhase] = useState(0);
  const messagesEndRef = useRef(null);

  const scenarios = {
    review: {
      initial: "I see there are 2 open comments on the Caching Layer Design doc (PR #342). What would you like me to do?",
      greeting: null,
    },
    newdoc: {
      initial: null,
      greeting:
        "What kind of document would you like to create? I have access to your repos and can look at existing docs for style and conventions.",
    },
  };

  useEffect(() => {
    const msg = context === "review" ? scenarios.review.initial : scenarios.newdoc.greeting;
    if (msg) {
      setIsTyping(true);
      const t = setTimeout(() => {
        setMessages([{ role: "assistant", content: msg }]);
        setIsTyping(false);
      }, 800);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const agentConvo = {
    review: [
      {
        trigger: null,
        responses: [
          {
            type: "tool",
            name: "Read",
            detail: "docs/caching.md (lines 40-65)",
            delay: 600,
          },
          {
            type: "tool",
            name: "GitHub API",
            detail: "Fetching PR #342 review comments",
            delay: 500,
          },
          {
            type: "thinking",
            content:
              "Alex's comment asks about consistency guarantees during the propagation window between writes and invalidation events. Jordan wants load test benchmarks for the Redis Cluster configuration. Let me address both.",
            delay: 700,
          },
          {
            type: "tool",
            name: "Edit",
            detail: 'docs/caching.md \u2014 Adding "Consistency Guarantees" subsection after Cache Invalidation Strategy',
            delay: 800,
          },
          {
            type: "tool",
            name: "Edit",
            detail: "docs/caching.md \u2014 Adding benchmark table to Performance Considerations section",
            delay: 600,
          },
          {
            type: "tool",
            name: "Bash",
            detail: 'git commit -m "Address review feedback: add consistency guarantees and benchmarks"',
            delay: 500,
          },
          {
            type: "tool",
            name: "Bash",
            detail: "git push origin docs/caching-design",
            delay: 400,
          },
          {
            type: "message",
            content:
              "Done! I've pushed a commit that addresses both comments:\n\n**For Alex's comment** (consistency guarantees): Added a new subsection documenting that the system provides eventual consistency with a typical propagation window of <50ms, and explaining the TTL safety net for edge cases.\n\n**For Jordan's comment** (benchmarks): Added a performance table showing load test results \u2014 p50/p95/p99 latencies, throughput at various concurrency levels, and the cluster's measured capacity under sustained load.\n\nThe PR is updated. Reviewers will see the new changes highlighted in DocReview.",
            delay: 1000,
          },
        ],
      },
    ],
    newdoc: [
      {
        trigger: null,
        responses: [
          {
            type: "tool",
            name: "Glob",
            detail: "docs/**/*.md \u2014 Finding existing docs for style reference",
            delay: 500,
          },
          {
            type: "tool",
            name: "Read",
            detail: "docs/caching.md, docs/auth-migration.md \u2014 Learning your doc conventions",
            delay: 700,
          },
          {
            type: "tool",
            name: "Grep",
            detail: 'src/services/events/ \u2014 Searching for "event sourcing" patterns',
            delay: 600,
          },
          {
            type: "tool",
            name: "Read",
            detail: "src/services/events/processor.go, src/services/events/store.go",
            delay: 500,
          },
          {
            type: "thinking",
            content:
              "The codebase uses event sourcing in the events service with a custom store implementation. The existing design docs follow a consistent format: Overview, Goals, Architecture, with detailed subsections. I'll draft an RFC following the same structure.",
            delay: 800,
          },
          {
            type: "tool",
            name: "Write",
            detail: "docs/event-sourcing-rfc.md \u2014 Creating initial draft",
            delay: 1200,
          },
          {
            type: "tool",
            name: "Bash",
            detail: 'git checkout -b docs/event-sourcing-rfc && git add docs/ && git commit -m "Draft: Event Sourcing RFC"',
            delay: 600,
          },
          {
            type: "tool",
            name: "GitHub API",
            detail: "Creating PR #345 with reviewers: Sarah Chen, Alex Kim",
            delay: 500,
          },
          {
            type: "message",
            content:
              "I've created a first draft and opened PR #345. The doc covers:\n\n- **Overview** of the current event processing architecture and why we'd move to event sourcing\n- **Goals** aligned with what I found in the codebase (replay capability, audit trail, temporal queries)\n- **Architecture** showing how the existing `processor.go` and `store.go` would evolve\n- **Migration Strategy** for transitioning existing services incrementally\n\nI followed the same format and tone as your caching and auth-migration docs. You can review it right here in DocReview \u2014 want me to adjust anything before the reviewers see it?",
            delay: 1000,
          },
        ],
      },
    ],
  };

  const simulateAgent = (userMsg) => {
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setInput("");

    const convo = agentConvo[context] || agentConvo.review;
    const responses = convo[0].responses;

    let delay = 400;
    responses.forEach((resp, i) => {
      delay += resp.delay || 500;
      const d = delay;
      if (resp.type === "message") {
        setTimeout(() => setIsTyping(true), d - 300);
        setTimeout(() => {
          setIsTyping(false);
          setMessages((prev) => [...prev, { role: "assistant", content: resp.content }]);
        }, d + 600);
      } else {
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            { role: "tool", type: resp.type, name: resp.name, detail: resp.detail, content: resp.content },
          ]);
        }, d);
      }
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 57px)" }}>
      {/* Agent header */}
      <div
        style={{
          padding: "12px 24px",
          borderBottom: `1px solid ${COLORS.border}`,
          background: COLORS.surface,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: COLORS.purpleBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
          }}
        >
          &#9733;
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.text }}>
            {context === "review"
              ? "Agent \u2014 Caching Layer Design (PR #342)"
              : "Agent \u2014 New Document"}
          </div>
          <div style={{ fontSize: 12, color: COLORS.textSecondary }}>
            {context === "review"
              ? "Working in platform/core-services"
              : "Select a repo or describe what you need"}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {messages.map((msg, i) => {
          if (msg.role === "tool") {
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 8,
                  padding: "8px 12px",
                  background: COLORS.surfaceLight,
                  borderRadius: 8,
                  border: `1px solid ${COLORS.border}`,
                  fontSize: 13,
                  maxWidth: 600,
                }}
              >
                {msg.type === "thinking" ? (
                  <div>
                    <span style={{ color: COLORS.purple, fontWeight: 600, fontSize: 12 }}>
                      Thinking
                    </span>
                    <p style={{ color: COLORS.textSecondary, margin: "4px 0 0", lineHeight: 1.5, fontStyle: "italic" }}>
                      {msg.content}
                    </p>
                  </div>
                ) : (
                  <div>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: COLORS.accent,
                        background: "rgba(88,166,255,0.1)",
                        padding: "2px 6px",
                        borderRadius: 4,
                        marginRight: 8,
                      }}
                    >
                      {msg.name}
                    </span>
                    <span style={{ color: COLORS.textSecondary }}>{msg.detail}</span>
                  </div>
                )}
              </div>
            );
          }
          return (
            <div
              key={i}
              style={{
                display: "flex",
                gap: 10,
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              }}
            >
              {msg.role === "assistant" && <Avatar name="Agent" size={28} />}
              <div
                style={{
                  maxWidth: 600,
                  padding: "10px 16px",
                  borderRadius: 12,
                  background: msg.role === "user" ? "rgba(88,166,255,0.15)" : COLORS.surfaceLight,
                  border: `1px solid ${msg.role === "user" ? "rgba(88,166,255,0.3)" : COLORS.border}`,
                  fontSize: 14,
                  lineHeight: 1.6,
                  color: COLORS.text,
                  whiteSpace: "pre-wrap",
                }}
              >
                {msg.content}
              </div>
              {msg.role === "user" && <Avatar name="Scott" size={28} />}
            </div>
          );
        })}
        {isTyping && (
          <div style={{ display: "flex", gap: 10 }}>
            <Avatar name="Agent" size={28} />
            <div
              style={{
                padding: "12px 16px",
                borderRadius: 12,
                background: COLORS.surfaceLight,
                border: `1px solid ${COLORS.border}`,
                color: COLORS.textMuted,
                fontSize: 14,
              }}
            >
              Typing...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div
        style={{
          padding: "16px 24px",
          borderTop: `1px solid ${COLORS.border}`,
          background: COLORS.surface,
        }}
      >
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && input.trim()) simulateAgent(input.trim());
            }}
            placeholder={
              context === "review"
                ? 'Try: "Address both open comments"'
                : 'Try: "Write an RFC for migrating to event sourcing in the events service"'
            }
            style={{
              flex: 1,
              padding: "10px 16px",
              fontSize: 14,
              background: COLORS.bg,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 8,
              color: COLORS.text,
              outline: "none",
            }}
          />
          <Button
            primary
            disabled={!input.trim()}
            onClick={() => {
              if (input.trim()) simulateAgent(input.trim());
            }}
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("dashboard");
  const [agentContext, setAgentContext] = useState("review");

  return (
    <div
      style={{
        background: COLORS.bg,
        color: COLORS.text,
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
        minHeight: "100vh",
      }}
    >
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        * { box-sizing: border-box; }
        ::placeholder { color: ${COLORS.textMuted}; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 4px; }
      `}</style>

      {/* Top nav */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px",
          height: 57,
          borderBottom: `1px solid ${COLORS.border}`,
          background: COLORS.surface,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.text,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
            onClick={() => setView("dashboard")}
          >
            <span style={{ color: COLORS.accent }}>&#9671;</span> DocReview
          </div>
          {view !== "dashboard" && (
            <button
              onClick={() => setView("dashboard")}
              style={{
                background: "none",
                border: "none",
                color: COLORS.textSecondary,
                fontSize: 13,
                cursor: "pointer",
                padding: "4px 8px",
              }}
            >
              &larr; Dashboard
            </button>
          )}
          {view === "review" && (
            <span style={{ fontSize: 14, color: COLORS.textSecondary }}>
              platform/core-services / PR #342 &mdash; Caching Layer Design
            </span>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {view === "review" && (
            <Button
              small
              onClick={() => {
                setAgentContext("review");
                setView("agent");
              }}
              style={{ borderColor: COLORS.purple, color: COLORS.purple }}
            >
              <span style={{ marginRight: 4 }}>&#9733;</span> Agent
            </Button>
          )}
          <Avatar name="Scott" size={30} />
        </div>
      </div>

      {/* Views */}
      {view === "dashboard" && (
        <Dashboard
          onOpenReview={() => setView("review")}
          onNewDoc={() => {
            setAgentContext("newdoc");
            setView("agent");
          }}
        />
      )}
      {view === "review" && (
        <ReviewView
          onBack={() => setView("dashboard")}
          onOpenAgent={() => {
            setAgentContext("review");
            setView("agent");
          }}
        />
      )}
      {view === "agent" && (
        <AgentView
          onBack={() => setView(agentContext === "review" ? "review" : "dashboard")}
          context={agentContext}
        />
      )}
    </div>
  );
}
