import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

// The share card: the app icon, its name and the README's one-liner, in the
// icon's own olive and cream. Rendered once at build time.
export const alt =
  "FocusFlow: a productivity dashboard for students, with tasks, subjects, a calendar and a study timer."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpengraphImage() {
  const icon = await readFile(join(process.cwd(), "src/app/icon.svg"), "utf8")
  const iconSrc = `data:image/svg+xml;base64,${Buffer.from(icon).toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "linear-gradient(160deg, #6d8449 0%, #45582b 100%)",
          color: "#f2f0e3",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          <img src={iconSrc} width={168} height={168} alt="" style={{ borderRadius: 40, boxShadow: "0 12px 40px rgba(0,0,0,.25)" }} />
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -3 }}>FocusFlow</div>
        </div>
        <div style={{ marginTop: 56, fontSize: 44, lineHeight: 1.3, opacity: 0.92 }}>
          A productivity dashboard for students: tasks, subjects, a calendar and a study timer in one place.
        </div>
        <div style={{ marginTop: 48, fontSize: 30, opacity: 0.7 }}>focusflow.abgupta.me</div>
      </div>
    ),
    size,
  )
}
