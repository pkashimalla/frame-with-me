export type ModerationUser = {
  id: string;
  suspendedAt: string | null;
  suspendedReason: string | null;
};

export type OpenOffer = { id: string; status: string };

export type AdminAction = {
  action: 'suspend' | 'unsuspend' | 'force_cancel' | 'refund_flag' | 'verify' | 'unverify';
  targetType: 'user' | 'job' | 'payment';
  targetId: string;
  reason: string;
  at: string;
};

export function suspendUser(input: {
  user: ModerationUser;
  reason: string;
  openOffers: OpenOffer[];
  nowIso: string;
}): {
  user: ModerationUser;
  cancelledOffers: OpenOffer[];
  audit: AdminAction;
} {
  const reason = input.reason.trim();
  if (!reason) throw new Error('reason_required');

  return {
    user: {
      ...input.user,
      suspendedAt: input.nowIso,
      suspendedReason: reason,
    },
    cancelledOffers: input.openOffers.map((o) =>
      o.status === 'offered' || o.status === 'queued' ? { ...o, status: 'cancelled' } : o,
    ),
    audit: {
      action: 'suspend',
      targetType: 'user',
      targetId: input.user.id,
      reason,
      at: input.nowIso,
    },
  };
}

export function forceCancelJob(input: {
  jobId: string;
  reason: string;
  nowIso: string;
}): { jobStatus: 'cancelled'; audit: AdminAction } {
  const reason = input.reason.trim();
  if (!reason) throw new Error('reason_required');
  return {
    jobStatus: 'cancelled',
    audit: {
      action: 'force_cancel',
      targetType: 'job',
      targetId: input.jobId,
      reason,
      at: input.nowIso,
    },
  };
}
