export const teTemplates: Record<string, (p: Record<string, string | number>) => string> = {
  'offer.new': (p) => `${p.jobName ?? 'జాబ్'} కోసం కొత్త ఆఫర్. గడువు లోపు స్పందించండి.`,
  'offer.accepted': (p) => `${p.talentName ?? 'టాలెంట్'} అంగీకరించారు. ధృవీకరించడానికి డిపాజిట్ చెల్లించండి.`,
  'deposit.paid': (p) => `${p.jobName ?? 'జాబ్'} కోసం డిపాజిట్ చెల్లింది. నిర్ధారించబడింది.`,
  'chat.message': (p) => `${p.jobName ?? 'మీ జాబ్'} లో కొత్త సందేశం.`,
};
