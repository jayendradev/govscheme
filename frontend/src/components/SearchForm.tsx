"use client";

import type { FormEvent } from "react";

import { clipSearchQuery } from "@/lib/search-query";

type Props = {
  action: string;
  id: string;
  label: string;
  placeholder: string;
  defaultValue?: string;
  buttonLabel: string;
  className?: string;
};

export default function SearchForm({
  action,
  id,
  label,
  placeholder,
  defaultValue = "",
  buttonLabel,
  className = "yb-search",
}: Props) {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const input = form.elements.namedItem("q");
    if (!(input instanceof HTMLInputElement)) return;
    const clipped = clipSearchQuery(input.value);
    if (clipped === input.value.trim()) return;
    event.preventDefault();
    input.value = clipped;
    const url = new URL(action, window.location.origin);
    if (clipped) url.searchParams.set("q", clipped);
    else url.searchParams.delete("q");
    window.location.assign(url.pathname + url.search);
  }

  return (
    <form className={className} action={action} method="get" role="search" onSubmit={onSubmit}>
      <label className="visually-hidden" htmlFor={id}>
        {label}
      </label>
      <input id={id} name="q" defaultValue={defaultValue} placeholder={placeholder} autoComplete="off" />
      <button type="submit">{buttonLabel}</button>
    </form>
  );
}
