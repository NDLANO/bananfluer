import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Feilside } from "@/features/feil/Feilside";
import { parseLang } from "@/i18n";

function useMålform() {
  return useRouterState({
    select: (st) => parseLang((st.location.search as Record<string, unknown>)["lang"]),
  });
}

function NotFoundComponent() {
  return <Feilside lang={useMålform()} ikkeFunnet />;
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  const lang = useMålform();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <Feilside
      lang={lang}
      prøvIgjen={async () => {
        await router.invalidate();
        reset();
      }}
    />
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Arv hos bananfluer" },
      { name: "description", content: "Kryss bananfluer og se hvordan egenskaper arves." },
      { property: "og:type", content: "website" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      // Satoshi hentes fra Fontshare på samme måte som ndla.no gjør. NDLA har ikke lisens til å
      // distribuere fonten selv. Avviket fra «ingen tredjepartsressurser» står i PROSJEKT.md.
      { rel: "preconnect", href: "https://api.fontshare.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://api.fontshare.com/v2/css?f[]=satoshi@1&display=swap",
      },
      { rel: "icon", href: "/ndla-favicon.png", type: "image/png", sizes: "32x32" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  // Målform fra ?lang=nb|nn, bokmål som standard (AGENTS.md).
  const lang = useRouterState({
    select: (st) =>
      (st.location.search as Record<string, unknown>)["lang"] === "nn" ? "nn" : "nb",
  });
  return (
    <html lang={lang}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
