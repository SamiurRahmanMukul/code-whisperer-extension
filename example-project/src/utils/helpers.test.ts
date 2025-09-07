import { describe, expect, it, vi } from "vitest";
import { camelToKebab, capitalize, chunk, cn, debounce, deepClone, deepEqual, escapeHtml, formatFileSize, generateId, generateUUID, getFileExtension, groupBy, isEmpty, kebabToCamel, mergeDeep, omit, pick, range, retry, sleep, sortBy, stripHtml, throttle, toTitleCase, truncate, unique } from "./helpers";

describe("Helper Functions", () => {
  describe("cn", () => {
    it("combines class names correctly", () => {
      expect(cn("class1", "class2")).toBe("class1 class2");
      expect(cn("class1", undefined, "class2")).toBe("class1 class2");
      expect(cn({ active: true, disabled: false })).toBe("active");
    });
  });

  describe("debounce", () => {
    it("debounces function calls", async () => {
      const fn = vi.fn();
      const debouncedFn = debounce(fn, 100);

      debouncedFn();
      debouncedFn();
      debouncedFn();

      expect(fn).not.toHaveBeenCalled();

      await sleep(150);
      expect(fn).toHaveBeenCalledTimes(1);
    });
  });

  describe("throttle", () => {
    it("throttles function calls", async () => {
      const fn = vi.fn();
      const throttledFn = throttle(fn, 100);

      throttledFn();
      throttledFn();
      throttledFn();

      expect(fn).toHaveBeenCalledTimes(1);

      await sleep(150);
      throttledFn();
      expect(fn).toHaveBeenCalledTimes(2);
    });
  });

  describe("generateId", () => {
    it("generates random ID of specified length", () => {
      const id = generateId(10);
      expect(id).toHaveLength(10);
      expect(typeof id).toBe("string");
    });

    it("generates different IDs on subsequent calls", () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).not.toBe(id2);
    });
  });

  describe("generateUUID", () => {
    it("generates valid UUID format", () => {
      const uuid = generateUUID();
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      expect(uuid).toMatch(uuidRegex);
    });
  });

  describe("deepClone", () => {
    it("clones primitive values", () => {
      expect(deepClone(42)).toBe(42);
      expect(deepClone("hello")).toBe("hello");
      expect(deepClone(true)).toBe(true);
      expect(deepClone(null)).toBe(null);
    });

    it("clones arrays", () => {
      const arr = [1, 2, { a: 3 }];
      const cloned = deepClone(arr);
      expect(cloned).toEqual(arr);
      expect(cloned).not.toBe(arr);
      expect(cloned[2]).not.toBe(arr[2]);
    });

    it("clones objects", () => {
      const obj = { a: 1, b: { c: 2 } };
      const cloned = deepClone(obj);
      expect(cloned).toEqual(obj);
      expect(cloned).not.toBe(obj);
      expect(cloned.b).not.toBe(obj.b);
    });

    it("clones dates", () => {
      const date = new Date();
      const cloned = deepClone(date);
      expect(cloned).toEqual(date);
      expect(cloned).not.toBe(date);
    });
  });

  describe("deepEqual", () => {
    it("compares primitive values", () => {
      expect(deepEqual(1, 1)).toBe(true);
      expect(deepEqual("a", "a")).toBe(true);
      expect(deepEqual(1, 2)).toBe(false);
    });

    it("compares objects", () => {
      expect(deepEqual({ a: 1 }, { a: 1 })).toBe(true);
      expect(deepEqual({ a: 1 }, { a: 2 })).toBe(false);
      expect(deepEqual({ a: { b: 1 } }, { a: { b: 1 } })).toBe(true);
    });

    it("compares arrays", () => {
      expect(deepEqual([1, 2], [1, 2])).toBe(true);
      expect(deepEqual([1, 2], [2, 1])).toBe(false);
    });

    it("compares dates", () => {
      const date1 = new Date("2023-01-01");
      const date2 = new Date("2023-01-01");
      const date3 = new Date("2023-01-02");
      expect(deepEqual(date1, date2)).toBe(true);
      expect(deepEqual(date1, date3)).toBe(false);
    });
  });

  describe("capitalize", () => {
    it("capitalizes first letter", () => {
      expect(capitalize("hello")).toBe("Hello");
      expect(capitalize("HELLO")).toBe("Hello");
      expect(capitalize("hELLO")).toBe("Hello");
    });
  });

  describe("toTitleCase", () => {
    it("converts to title case", () => {
      expect(toTitleCase("hello world")).toBe("Hello World");
      expect(toTitleCase("HELLO WORLD")).toBe("Hello World");
    });
  });

  describe("camelToKebab", () => {
    it("converts camelCase to kebab-case", () => {
      expect(camelToKebab("camelCase")).toBe("camel-case");
      expect(camelToKebab("someVariableName")).toBe("some-variable-name");
    });
  });

  describe("kebabToCamel", () => {
    it("converts kebab-case to camelCase", () => {
      expect(kebabToCamel("kebab-case")).toBe("kebabCase");
      expect(kebabToCamel("some-variable-name")).toBe("someVariableName");
    });
  });

  describe("truncate", () => {
    it("truncates text with ellipsis", () => {
      expect(truncate("Hello World", 5)).toBe("He...");
      expect(truncate("Hi", 5)).toBe("Hi");
      expect(truncate("Hello World", 5, "***")).toBe("He***");
    });
  });

  describe("stripHtml", () => {
    it("removes HTML tags", () => {
      // Mock DOM methods
      const mockDiv = {
        innerHTML: "",
        textContent: "Hello World",
        innerText: "Hello World",
      };
      vi.spyOn(document, "createElement").mockReturnValue(mockDiv as any);

      expect(stripHtml("<p>Hello <strong>World</strong></p>")).toBe("Hello World");
    });
  });

  describe("escapeHtml", () => {
    it("escapes HTML special characters", () => {
      expect(escapeHtml('<script>alert("xss")</script>')).toBe("&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;");
      expect(escapeHtml("Tom & Jerry")).toBe("Tom &amp; Jerry");
    });
  });

  describe("formatFileSize", () => {
    it("formats file sizes correctly", () => {
      expect(formatFileSize(0)).toBe("0 Bytes");
      expect(formatFileSize(1024)).toBe("1 KB");
      expect(formatFileSize(1024 * 1024)).toBe("1 MB");
      expect(formatFileSize(1536, 1)).toBe("1.5 KB");
    });
  });

  describe("getFileExtension", () => {
    it("extracts file extensions", () => {
      expect(getFileExtension("file.txt")).toBe("txt");
      expect(getFileExtension("image.png")).toBe("png");
      expect(getFileExtension("archive.tar.gz")).toBe("gz");
      expect(getFileExtension("noextension")).toBe("");
    });
  });

  describe("isEmpty", () => {
    it("checks if values are empty", () => {
      expect(isEmpty(null)).toBe(true);
      expect(isEmpty(undefined)).toBe(true);
      expect(isEmpty("")).toBe(true);
      expect(isEmpty("   ")).toBe(true);
      expect(isEmpty([])).toBe(true);
      expect(isEmpty({})).toBe(true);
      expect(isEmpty("hello")).toBe(false);
      expect(isEmpty([1])).toBe(false);
      expect(isEmpty({ a: 1 })).toBe(false);
    });
  });

  describe("sleep", () => {
    it("resolves after specified time", async () => {
      const start = Date.now();
      await sleep(100);
      const end = Date.now();
      expect(end - start).toBeGreaterThanOrEqual(90); // Allow some tolerance
    });
  });

  describe("retry", () => {
    it("retries failed functions", async () => {
      let attempts = 0;
      const fn = vi.fn().mockImplementation(() => {
        attempts++;
        if (attempts < 3) {
          throw new Error("Failed");
        }
        return "success";
      });

      const result = await retry(fn, 3, 10);
      expect(result).toBe("success");
      expect(fn).toHaveBeenCalledTimes(3);
    });

    it("throws after max attempts", async () => {
      const fn = vi.fn().mockRejectedValue(new Error("Always fails"));

      await expect(retry(fn, 2, 10)).rejects.toThrow("Always fails");
      expect(fn).toHaveBeenCalledTimes(2);
    });
  });

  describe("range", () => {
    it("creates number ranges", () => {
      expect(range(0, 5)).toEqual([0, 1, 2, 3, 4]);
      expect(range(1, 4)).toEqual([1, 2, 3]);
      expect(range(0, 10, 2)).toEqual([0, 2, 4, 6, 8]);
    });
  });

  describe("chunk", () => {
    it("chunks arrays into smaller arrays", () => {
      expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
      expect(chunk([1, 2, 3, 4], 2)).toEqual([
        [1, 2],
        [3, 4],
      ]);
      expect(chunk([], 2)).toEqual([]);
    });
  });

  describe("unique", () => {
    it("removes duplicates from arrays", () => {
      expect(unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
      expect(unique(["a", "b", "a", "c"])).toEqual(["a", "b", "c"]);
    });
  });

  describe("groupBy", () => {
    it("groups array items by key", () => {
      const items = [
        { type: "fruit", name: "apple" },
        { type: "fruit", name: "banana" },
        { type: "vegetable", name: "carrot" },
      ];

      const grouped = groupBy(items, "type");
      expect(grouped.fruit).toHaveLength(2);
      expect(grouped.vegetable).toHaveLength(1);
    });
  });

  describe("sortBy", () => {
    it("sorts arrays by key", () => {
      const items = [
        { name: "Charlie", age: 30 },
        { name: "Alice", age: 25 },
        { name: "Bob", age: 35 },
      ];

      const sortedByName = sortBy(items, "name");
      expect(sortedByName[0].name).toBe("Alice");

      const sortedByAge = sortBy(items, "age", "desc");
      expect(sortedByAge[0].age).toBe(35);
    });
  });

  describe("pick", () => {
    it("picks specified keys from object", () => {
      const obj = { a: 1, b: 2, c: 3 };
      expect(pick(obj, ["a", "c"])).toEqual({ a: 1, c: 3 });
    });
  });

  describe("omit", () => {
    it("omits specified keys from object", () => {
      const obj = { a: 1, b: 2, c: 3 };
      expect(omit(obj, ["b"])).toEqual({ a: 1, c: 3 });
    });
  });

  describe("mergeDeep", () => {
    it("merges objects deeply", () => {
      const obj1 = { a: { b: 1 }, c: 2 };
      const obj2 = { a: { d: 3 }, e: 4 };
      const merged = mergeDeep(obj1, obj2);

      expect(merged).toEqual({
        a: { b: 1, d: 3 },
        c: 2,
        e: 4,
      });
    });
  });
});
