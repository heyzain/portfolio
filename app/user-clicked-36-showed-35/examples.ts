export const brokenExample = `"use client";

import { useEffect, useState } from "react";

export function ProductDetails({ productId }) {
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch(\`/api/products/\${productId}\`);
        if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
        setProduct(await response.json());
      } catch {
        setError("Could not load product details.");
      }
    }

    void load();
  }, [productId]);

  if (error) return <p role="alert">{error}</p>;
  return <p>{product?.name ?? "Loading product…"}</p>;
}`;

export const regressionExample = `// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ProductPicker } from "./ProductPicker";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("keeps Product 36 after Product 35 arrives late", async () => {
  const pending = new Map();
  const fetchStub = vi.fn(url => new Promise(resolve => {
    pending.set(url, resolve);
  }));
  vi.stubGlobal("fetch", fetchStub);

  render(<ProductPicker />);
  fireEvent.click(screen.getByRole("button", { name: "Product 36" }));
  await waitFor(() => expect(pending.size).toBe(2));

  async function resolveProduct(id) {
    await act(async () => {
      pending.get(\`/api/products/\${id}\`)(
        Response.json({ name: \`Details for Product \${id}\` })
      );
    });
  }

  await resolveProduct(36);
  expect(screen.getByRole("status").textContent).toBe("Details for Product 36");

  await resolveProduct(35);
  expect(screen.getByRole("status").textContent).toBe("Details for Product 36");
  expect(screen.getByRole("button", { name: "Product 36" })
    .getAttribute("aria-pressed")).toBe("true");
});`;

export const correctedExample = `"use client";

import { useEffect, useState } from "react";

export function ProductPicker() {
  const [state, setState] = useState({
    intent: { productId: 35 },
    status: "loading",
  });
  const { intent } = state;

  function select(productId) {
    // A fresh object identifies every selection, including retries.
    setState({ intent: { productId }, status: "loading" });
  }

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    function publish(result) {
      if (!active) return;
      setState(current =>
        current.intent === intent ? { intent, ...result } : current
      );
    }

    async function load() {
      try {
        const response = await fetch(
          \`/api/products/\${intent.productId}\`,
          { signal: controller.signal }
        );

        if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
        const product = await response.json();
        publish({ status: "success", product });
      } catch {
        publish({ status: "error" });
      }
    }

    void load();
    return () => {
      active = false;
      controller.abort();
    };
  }, [intent]);

  return (
    <div>
      {[35, 36].map(id => (
        <button
          key={id}
          type="button"
          aria-pressed={intent.productId === id}
          onClick={() => select(id)}
        >
          Product {id}
        </button>
      ))}
      {state.status === "loading" && (
        <p role="status">Loading Product {intent.productId}…</p>
      )}
      {state.status === "error" && (
        <p role="alert">Could not load Product {intent.productId}.</p>
      )}
      {state.status === "success" && (
        <p role="status">{state.product.name}</p>
      )}
    </div>
  );
}`;
