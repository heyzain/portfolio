export const profileFields = ["displayName", "email"];

export function reconcileRefetch(previousServer, incomingServer, draft) {
  const nextDraft = { ...draft };
  const conflicts = [];
  for (const field of profileFields) {
    const dirty = draft[field] !== previousServer[field];
    if (!dirty) nextDraft[field] = incomingServer[field];
    else if (incomingServer[field] !== previousServer[field] && incomingServer[field] !== draft[field]) conflicts.push(field);
  }
  return { server: incomingServer, draft: nextDraft, conflicts };
}

export function reconcileSaveResponse(submitted, currentDraft, confirmed) {
  return Object.fromEntries(profileFields.map((field) => [
    field,
    currentDraft[field] === submitted[field] ? confirmed[field] : currentDraft[field],
  ]));
}
