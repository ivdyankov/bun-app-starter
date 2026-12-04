import { describe, expect, it } from "bun:test"

import hello from "./hello.ts"

describe("when a name is given", () => {
  it("should greet that name", () => {
    expect(hello("Bun")).toBe("Hello, Bun!")
  })
})
