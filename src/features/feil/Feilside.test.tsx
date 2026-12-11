import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { afterEach, expect, it, vi } from "vitest";
import { Route } from "@/routes/__root";
import { oversett } from "@/i18n";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

for (const lang of ["nb", "nn"] as const) {
  it(`prøver rutelasting igjen uten å vise interne feil (${lang})`, async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
    let forsøk = 0;
    const root = createRootRoute({
      component: Outlet,
      errorComponent: Route.options.errorComponent,
    });
    const child = createRoute({
      getParentRoute: () => root,
      path: "/",
      validateSearch: () => ({ lang }),
      loader: () => {
        forsøk++;
        if (forsøk === 1) throw new Error("Intern detalj som ikke skal vises");
      },
      component: () => <main data-testid="lastet" />,
    });
    const router = createRouter({
      routeTree: root.addChildren([child]),
      history: createMemoryHistory({ initialEntries: [`/?lang=${lang}`] }),
    });
    render(<RouterProvider router={router} />);
    const knapp = await screen.findByRole("button", {
      name: oversett(lang, "feil.provIgjen"),
    });
    expect(screen.queryByText("Intern detalj som ikke skal vises")).toBeNull();
    fireEvent.click(knapp);
    await waitFor(() => expect(screen.getByTestId("lastet")).toBeInTheDocument());
    expect(forsøk).toBe(2);
  });
}
