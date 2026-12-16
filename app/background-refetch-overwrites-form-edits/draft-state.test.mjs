import assert from "node:assert/strict";
import { reconcileRefetch, reconcileSaveResponse } from "./draft-state.mjs";

const alex = { displayName: "Alex", email: "alex@example.com" };
const cases = [
  ["untouched drafts accept refreshed fields", () => {
    const incoming = { ...alex, email: "alex@new.example" };
    assert.deepEqual(reconcileRefetch(alex, incoming, alex), { server: incoming, draft: incoming, conflicts: [] });
  }],
  ["dirty fields survive while untouched fields update", () => {
    const incoming = { ...alex, email: "alex@new.example" };
    const result = reconcileRefetch(alex, incoming, { ...alex, displayName: "Alex Morgan" });
    assert.deepEqual(result.draft, { displayName: "Alex Morgan", email: "alex@new.example" });
    assert.deepEqual(result.conflicts, []);
  }],
  ["same-field remote edits are reported without replacing the draft", () => {
    const incoming = { ...alex, displayName: "Alex Rivera" };
    const result = reconcileRefetch(alex, incoming, { ...alex, displayName: "Alex Morgan" });
    assert.equal(result.draft.displayName, "Alex Morgan");
    assert.deepEqual(result.conflicts, ["displayName"]);
  }],
  ["save confirmation preserves edits made while save was pending", () => {
    const submitted = { ...alex, displayName: "Alex Morgan" };
    const editedWhileSaving = { ...submitted, displayName: "Alex Morgan Lee" };
    const confirmed = { ...submitted, email: "alex@confirmed.example" };
    assert.deepEqual(reconcileSaveResponse(submitted, editedWhileSaving, confirmed), {
      displayName: "Alex Morgan Lee", email: "alex@confirmed.example",
    });
  }],
];

for (const [name, run] of cases) {
  run();
  process.stdout.write(`✓ ${name}\n`);
}
process.stdout.write(`${cases.length} draft reconciliation checks passed.\n`);
