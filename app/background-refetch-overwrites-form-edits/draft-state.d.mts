export type ProfileDraft = { displayName: string; email: string };
export function reconcileRefetch(previousServer: ProfileDraft, incomingServer: ProfileDraft, draft: ProfileDraft): { server: ProfileDraft; draft: ProfileDraft; conflicts: Array<keyof ProfileDraft> };
export function reconcileSaveResponse(submitted: ProfileDraft, currentDraft: ProfileDraft, confirmed: ProfileDraft): ProfileDraft;
