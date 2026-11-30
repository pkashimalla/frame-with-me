export const hiTemplates: Record<string, (p: Record<string, string | number>) => string> = {
  'offer.new': (p) => `${p.jobName ?? 'जॉब'} के लिए नया ऑफ़र। समय सीमा से पहले जवाब दें।`,
  'offer.accepted': (p) => `${p.talentName ?? 'टैलेंट'} ने स्वीकार किया। कन्फ़र्म करने के लिए डिपॉज़िट दें।`,
  'deposit.paid': (p) => `${p.jobName ?? 'जॉब'} के लिए डिपॉज़िट भुगतान हो गया। कन्फ़र्म।`,
  'chat.message': (p) => `${p.jobName ?? 'आपकी जॉब'} पर नया संदेश।`,
};
