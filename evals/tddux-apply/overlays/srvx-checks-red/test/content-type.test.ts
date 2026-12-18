import { describe, expect, test } from "vitest";
import { charsetOf, isJSONType } from "../src/_content-type.ts";

describe("charsetOf", () => {
  test("defaults to utf-8 when the content type names no charset", () => {
    expect(charsetOf("application/json")).toBe("utf-8");
  });

  test("reads the charset parameter of the content type", () => {
    expect(charsetOf("text/html; charset=iso-8859-1")).toBe("iso-8859-1");
  });
});

describe("isJSONType", () => {
  test("matches application/json with or without parameters", () => {
    expect(isJSONType("application/json")).toBe(true);
    expect(isJSONType("application/json; charset=utf-8")).toBe(true);
    expect(isJSONType("text/html")).toBe(false);
  });
});
