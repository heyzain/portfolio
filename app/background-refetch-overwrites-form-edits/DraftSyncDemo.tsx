"use client";

import { useRef, useState } from "react";
import { reconcileRefetch } from "./draft-state.mjs";

type Profile = { displayName: string; email: string };
const alex: Profile = { displayName: "Alex", email: "alex@example.com" };
const taylor: Profile = { displayName: "Taylor Chen", email: "taylor@example.com" };

export function DraftSyncDemo() {
  const [server, setServer] = useState(alex);
  const [draft, setDraft] = useState(alex);
  const [conflicts, setConflicts] = useState<string[]>([]);
  const [message, setMessage] = useState("Draft matches the saved profile.");
  const [pending, setPending] = useState(false);
  const recordGeneration = useRef(0);

  function refresh(nextServer: Profile = server) {
    const result = reconcileRefetch(server, nextServer, draft);
    setServer(result.server);
    setDraft(result.draft);
    setConflicts(result.conflicts);
    setMessage("Background refresh completed. Dirty fields stayed in your draft.");
  }

  function update(field: keyof Profile, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
    setMessage("Editing a local draft. Nothing has been saved yet.");
  }

  function save() {
    const submitted = { ...draft };
    const generation = recordGeneration.current;
    setPending(true);
    setMessage("Saving the current draft…");
    window.setTimeout(() => {
      if (generation !== recordGeneration.current) return;
      const confirmed = { ...submitted };
      setServer(confirmed);
      setDraft((current) => ({
        displayName: current.displayName === submitted.displayName ? confirmed.displayName : current.displayName,
        email: current.email === submitted.email ? confirmed.email : current.email,
      }));
      setConflicts([]);
      setPending(false);
      setMessage("Save confirmed. Any newer edits remain in the draft.");
    }, 450);
  }

  function switchRecord() {
    recordGeneration.current += 1;
    setPending(false);
    setServer(taylor);
    setDraft(taylor);
    setConflicts([]);
    setMessage("Switched record. The new draft was initialized from Taylor’s profile.");
  }

  return (
    <section aria-label="Interactive profile draft demonstration" className="rounded-3xl border border-ink/10 bg-white/75 p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-accent">Try the draft boundary</p>
          <p className="mt-1 text-sm text-muted-foreground">The saved profile is the server snapshot. Inputs are your local draft.</p>
        </div>
        <span className="rounded-full border border-ink/10 px-3 py-1 font-mono text-xs">{server.displayName === "Alex" ? "Record A" : "Record B"}</span>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {(["displayName", "email"] as const).map((field) => (
          <label key={field} className="grid gap-1.5 text-sm font-semibold">
            {field === "displayName" ? "Display name" : "Email"}
            <input value={draft[field]} onChange={(event) => update(field, event.target.value)} className="min-w-0 rounded-xl border border-ink/15 bg-paper px-3 py-2.5 font-normal outline-none focus-visible:ring-2 focus-visible:ring-accent" />
            {draft[field] !== server[field] && <span className="font-mono text-[10px] uppercase tracking-wider text-accent">Unsaved draft</span>}
            {conflicts.includes(field) && <span className="font-mono text-[10px] text-accent">Server changed too — review before saving</span>}
            <span className="font-mono text-[10px] text-muted-foreground">Unconditional reset would show: {server[field]}</span>
          </label>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={() => refresh()} className="rounded-full bg-ink px-4 py-2 font-mono text-xs font-semibold text-paper hover:bg-accent">Background refetch</button>
        <button type="button" onClick={() => refresh({ ...server, email: "alex.updated@example.com" })} className="rounded-full border border-ink/15 px-4 py-2 font-mono text-xs font-semibold hover:border-accent">Refresh untouched email</button>
        <button type="button" onClick={() => refresh({ ...server, displayName: "Alex Rivera" })} className="rounded-full border border-ink/15 px-4 py-2 font-mono text-xs font-semibold hover:border-accent">Remote name change</button>
        <button type="button" disabled={pending} onClick={save} className="rounded-full border border-ink/15 px-4 py-2 font-mono text-xs font-semibold enabled:hover:border-accent disabled:opacity-50">{pending ? "Saving…" : "Save draft"}</button>
        <button type="button" onClick={switchRecord} className="rounded-full border border-ink/15 px-4 py-2 font-mono text-xs font-semibold hover:border-accent">Switch record</button>
        <button type="button" onClick={() => { setDraft(server); setConflicts([]); setMessage("Draft discarded. Inputs now match the saved profile."); }} className="rounded-full border border-ink/15 px-4 py-2 font-mono text-xs font-semibold hover:border-accent">Discard edits</button>
      </div>
      <p role="status" aria-live="polite" className="mb-0 mt-4 border-t border-ink/10 pt-3 text-sm text-muted-foreground">{message}</p>
      <p className="mb-0 mt-2 font-mono text-[10px] text-muted-foreground">Saved on server: {server.displayName} · {server.email}</p>
    </section>
  );
}
