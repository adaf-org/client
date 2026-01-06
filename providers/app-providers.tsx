"use client";
import type { ReactNode } from "react";
// import { ThemeProvider } from "./theme-provider";

type AppProvidersProps = Readonly<{ children: ReactNode }>;

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <div>
      {/*<ThemeProvider*/}
      {/*  attribute="class"*/}
      {/*  defaultTheme="system"*/}
      {/*  enableSystem*/}
      {/*  disableTransitionOnChange*/}
      {/*>*/}
        {children}
      {/*</ThemeProvider>*/}
    </div>
  );
}
