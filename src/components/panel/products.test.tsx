import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Products } from "./modules-business";
import { listCatalogProducts, listCatalogVariants, listPublicCategories } from "@/services/catalog.service";

vi.mock("@/providers/session-provider", () => {
  const session = { tokens: { accessToken: "token" }, activeCompanyId: 1, companies: [{ company: { id: 1, type: "food" } }] };
  return { useSession: () => ({ session }) };
});
vi.mock("@/services/catalog.service", () => ({
  listCatalogProducts: vi.fn(), listCatalogVariants: vi.fn(), listPublicCategories: vi.fn(),
}));

describe("Products", () => {
  beforeEach(() => {
    vi.mocked(listCatalogProducts).mockResolvedValue([]);
    vi.mocked(listCatalogVariants).mockResolvedValue([]);
    vi.mocked(listPublicCategories).mockResolvedValue([
      { id: 1, name: "Comidas", type: "food", status: "active" },
      { id: 2, name: "Ropa", type: "products", status: "active" },
    ]);
  });
  it("opens a new product without images and only offers categories for its company type", async () => {
    render(<Products />);
    await waitFor(() => expect(listPublicCategories).toHaveBeenCalled());
    fireEvent.click(screen.getByRole("button", { name: "Nuevo producto" }));
    expect(await screen.findByRole("heading", { name: "Nuevo producto" })).toBeTruthy();
    expect(screen.getByRole("option", { name: "Comidas" })).toBeTruthy();
    expect(screen.queryByRole("option", { name: "Ropa" })).toBeNull();
  });
});
