import {
  addInterest,
  createInterestRound,
  interestedInRound,
  pickInterested,
  startNextInterestRound,
} from '../interestRound';

describe('interestRound', () => {
  it('picks one and marks others not_selected', () => {
    let state = createInterestRound('job1');
    state = addInterest(state, 't1', 'Ravi');
    state = addInterest(state, 't2', 'Ananya');
    state = pickInterested(state, 't1');
    expect(state.status).toBe('picked');
    expect(state.signals.find((s) => s.talentUserId === 't1')?.status).toBe('picked');
    expect(state.signals.find((s) => s.talentUserId === 't2')?.status).toBe('not_selected');
  });

  it('round 2 closes leftover interested', () => {
    let state = createInterestRound('job1');
    state = addInterest(state, 't1');
    state = addInterest(state, 't2');
    state = startNextInterestRound(state);
    expect(state.round).toBe(2);
    expect(state.status).toBe('open');
    expect(state.signals.every((s) => s.round === 1 ? s.status === 'not_selected' : true)).toBe(
      true,
    );
    expect(interestedInRound(state)).toHaveLength(0);
  });
});
