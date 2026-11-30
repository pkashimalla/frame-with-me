import type { JobParties } from '../types';

export function resolveJobParties(input: {
  hirerUserId: string;
  workerUserId: string;
}): JobParties {
  const hirerUserId = input.hirerUserId.trim();
  const workerUserId = input.workerUserId.trim();
  if (!hirerUserId) throw new Error('missing_hirer');
  if (!workerUserId) throw new Error('missing_worker');
  assertNotSelfAccept(hirerUserId, workerUserId);
  return {
    hirerUserId,
    workerUserId,
    depositPayerUserId: hirerUserId,
  };
}

export function assertNotSelfAccept(hirerUserId: string, actorUserId: string): void {
  if (hirerUserId.trim() === actorUserId.trim()) {
    throw new Error('self_accept_blocked');
  }
}

export function assertDepositPayer(hirerUserId: string, actorUserId: string): void {
  if (hirerUserId.trim() !== actorUserId.trim()) {
    throw new Error('deposit_payer_must_be_hirer');
  }
}
