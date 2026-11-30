import { headers } from "next/headers";

import { isLocale, type Locale } from "@/lib/locale";

const LOCALE_HEADER = "x-yb-lang";
const PATH_HEADER = "x-yb-path";

export async function getLocale(): Promise<Locale> {
  try {
    const value = (await headers()).get(LOCALE_HEADER);
    if (isLocale(value)) return value;
  } catch {
    // Static generation has no request. Hindi is the source language.
  }
  return "hi";
}

export async function getRequestPath(): Promise<string> {
  try {
    const path = (await headers()).get(PATH_HEADER);
    if (path) return path;
  } catch {
    // Static generation has no request path.
  }
  return "/";
}
