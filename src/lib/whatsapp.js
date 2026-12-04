export function whatsappEnquiryUrl(number = import.meta.env.VITE_WHATSAPP_NUMBER) {
  const digits = (number || '').trim().replace(/[ ()+-]/g, '');
  if (!/^[1-9]\d{6,14}$/.test(digits)) return null;
  const message = 'Hello Aagomon, I would like to enquire about a demo for my property.';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
