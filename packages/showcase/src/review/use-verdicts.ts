"use client"

import * as React from "react"

export type Decision = "keep" | "rework" | "drop"

export type Verdict = {
  decision?: Decision
  remarks?: string
}

export type Verdicts = Record<string, Verdict>

const STORAGE_KEY = "ds-review-verdicts"
const EMPTY: Verdicts = {}
const listeners = new Set<() => void>()

let cache: { raw: string | null; value: Verdicts } = { raw: null, value: EMPTY }

function parse(raw: string | null): Verdicts {
  if (!raw) return EMPTY
  try {
    return JSON.parse(raw) as Verdicts
  } catch {
    return EMPTY
  }
}

function getSnapshot() {
  let raw = cache.raw
  try {
    raw = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    // Storage is blocked in some private windows: the verdicts then live in memory.
  }
  if (raw !== cache.raw) cache = { raw, value: parse(raw) }
  return cache.value
}

function getServerSnapshot() {
  return EMPTY
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

function write(next: Verdicts) {
  const raw = JSON.stringify(next)
  cache = { raw, value: next }
  try {
    window.localStorage.setItem(STORAGE_KEY, raw)
  } catch {
    // Same case as in getSnapshot.
  }
  listeners.forEach((listener) => listener())
}

function setVerdict(id: string, patch: Verdict) {
  const current = getSnapshot()
  const verdict = { ...current[id], ...patch }
  const rest = Object.fromEntries(
    Object.entries(current).filter(([other]) => other !== id)
  )
  const isEmpty = !verdict.decision && !verdict.remarks
  write(isEmpty ? rest : { ...rest, [id]: verdict })
}

/** The reviewer's decision and remarks for each entry, kept in the browser. */
export function useVerdicts() {
  const verdicts = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )
  return { verdicts, setVerdict }
}
