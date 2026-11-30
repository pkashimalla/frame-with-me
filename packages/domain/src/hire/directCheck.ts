export type DirectCheckStatus =
  | 'pending'
  | 'accepted'
  | 'passed'
  | 'expired'
  | 'withdrawn';

export type DirectCheck = {
  id: string;
  jobId: string;
  studioUserId: string;
  talentUserId: string;
  date: string;
  roleLabel: string;
  status: DirectCheckStatus;
};

export type DirectCheckEvent =
  | { type: 'accept' }
  | { type: 'pass' }
  | { type: 'expire' }
  | { type: 'withdraw' };

/** Accept alone is not deposit-confirmed — UI advances to talk/deposit separately. */
export function reduceDirectCheck(check: DirectCheck, event: DirectCheckEvent): DirectCheck {
  if (check.status !== 'pending') return check;
  switch (event.type) {
    case 'accept':
      return { ...check, status: 'accepted' };
    case 'pass':
      return { ...check, status: 'passed' };
    case 'expire':
      return { ...check, status: 'expired' };
    case 'withdraw':
      return { ...check, status: 'withdrawn' };
    default:
      return check;
  }
}

export function createDirectCheck(input: Omit<DirectCheck, 'status'>): DirectCheck {
  return { ...input, status: 'pending' };
}

export function isDirectCheckHireConfirmed(check: DirectCheck): boolean {
  return false; // deposit path confirms hire elsewhere
}

export function canTalkAfterDirectCheck(check: DirectCheck): boolean {
  return check.status === 'accepted';
}
