const SOURCE_URL = "https://github.com/WhiteMuush/Gardik"

// AGPL sections 5.d and 13: every user must see the legal notice and reach the running source.
export function SourceNotice() {
  return (
    <p className="text-center text-xs text-muted-foreground">
      Copyright (C) 2026 Melvin PETIT. Free software under the{" "}
      <a
        href={`${SOURCE_URL}/blob/main/LICENSE`}
        target="_blank"
        rel="noreferrer"
        className="underline hover:text-foreground"
      >
        GNU AGPL v3
      </a>
      , with no warranty.{" "}
      <a href={SOURCE_URL} target="_blank" rel="noreferrer" className="underline hover:text-foreground">
        Source code
      </a>
    </p>
  )
}
