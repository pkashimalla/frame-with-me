export type InterestSignalStatus = 'interested' | 'picked' | 'not_selected' | 'withdrawn';

export type InterestSignal = {
  id: string;
  jobId: string;
  round: number;
  talentUserId: string;
  status: InterestSignalStatus;
  displayName?: string;
};

export type InterestRoundStatus = 'open' | 'closed' | 'picked';

export type InterestRoundState = {
  jobId: string;
  round: number;
  status: InterestRoundStatus;
  signals: InterestSignal[];
};

export function createInterestRound(jobId: string, round = 1): InterestRoundState {
  return { jobId, round, status: 'open', signals: [] };
}

export function addInterest(
  state: InterestRoundState,
  talentUserId: string,
  displayName?: string,
): InterestRoundState {
  if (state.status !== 'open') return state;
  if (state.signals.some((s) => s.talentUserId === talentUserId && s.round === state.round)) {
    return state;
  }
  return {
    ...state,
    signals: [
      ...state.signals,
      {
        id: `int_${state.jobId}_${state.round}_${talentUserId}`,
        jobId: state.jobId,
        round: state.round,
        talentUserId,
        status: 'interested',
        displayName,
      },
    ],
  };
}

/** Pick one interested talent; others in this round → not_selected. Never locks calendar. */
export function pickInterested(
  state: InterestRoundState,
  talentUserId: string,
): InterestRoundState {
  if (state.status !== 'open') return state;
  const target = state.signals.find(
    (s) => s.talentUserId === talentUserId && s.round === state.round && s.status === 'interested',
  );
  if (!target) return state;
  const signals = state.signals.map((s) => {
    if (s.round !== state.round) return s;
    if (s.talentUserId === talentUserId && s.status === 'interested') {
      return { ...s, status: 'picked' as const };
    }
    if (s.status === 'interested') return { ...s, status: 'not_selected' as const };
    return s;
  });
  return { ...state, signals, status: 'picked' };
}

/** Close round without pick; leftover interested → not_selected; open next round. */
export function startNextInterestRound(state: InterestRoundState): InterestRoundState {
  const closedSignals = state.signals.map((s) =>
    s.round === state.round && s.status === 'interested'
      ? { ...s, status: 'not_selected' as const }
      : s,
  );
  return {
    jobId: state.jobId,
    round: state.round + 1,
    status: 'open',
    signals: closedSignals,
  };
}

export function interestedInRound(state: InterestRoundState): InterestSignal[] {
  return state.signals.filter((s) => s.round === state.round && s.status === 'interested');
}
