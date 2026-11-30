export const enTemplates: Record<string, (p: Record<string, string | number>) => string> = {
  'offer.new': (p) => `New offer for ${p.jobName ?? 'a job'}. Respond before it expires.`,
  'offer.accepted': (p) => `${p.talentName ?? 'Talent'} accepted. Pay the deposit to confirm.`,
  'deposit.paid': (p) => `Deposit paid for ${p.jobName ?? 'job'}. You're confirmed.`,
  'chat.message': (p) => `New message on ${p.jobName ?? 'your job'}.`,
};
