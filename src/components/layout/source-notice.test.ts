import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { SourceNotice } from "./SourceNotice"

describe("SourceNotice", () => {
  const html = renderToStaticMarkup(createElement(SourceNotice))

  it("offers the source code to every user of the service (AGPL section 13)", () => {
    expect(html).toContain('href="https://github.com/WhiteMuush/Gardik"')
  })

  it("shows the copyright, the license and the absence of warranty (AGPL section 5.d)", () => {
    expect(html).toContain("Melvin PETIT")
    expect(html).toContain('href="https://github.com/WhiteMuush/Gardik/blob/main/LICENSE"')
    expect(html).toContain("no warranty")
  })
})
