/**
 * Helper to open WhatsApp chat with pre-filled export inquiry message.
 * Targets the official Vicron Overseas WhatsApp number (+91 7983791314).
 */
export const openWhatsAppQuote = (formData, title = 'Export Quote Request') => {
  const phone = '917983791314';

  const lines = [
    `*${title} - Vicron Overseas*`,
    `---------------------------------------`,
    `👤 *Name:* ${formData.name ? formData.name.trim() : 'N/A'}`
  ];

  if (formData.company && formData.company.trim()) {
    lines.push(`🏢 *Company / Brand:* ${formData.company.trim()}`);
  }

  if (formData.country && formData.country.trim()) {
    lines.push(`🌍 *Country of Import:* ${formData.country.trim()}`);
  }

  if (formData.email && formData.email.trim()) {
    lines.push(`📧 *Email:* ${formData.email.trim()}`);
  }

  if (formData.phone && formData.phone.trim()) {
    lines.push(`📱 *Phone / WhatsApp:* ${formData.phone.trim()}`);
  }

  const categoryOrInterest = formData.interest || formData.program;
  if (categoryOrInterest) {
    lines.push(`📦 *Product / Category:* ${categoryOrInterest}`);
  }

  if (formData.message && formData.message.trim()) {
    lines.push(`📝 *Requirements / Specifications:*`);
    lines.push(formData.message.trim());
  }

  lines.push(`---------------------------------------`);
  lines.push(`_Sent via vicronoverseas.com_`);

  const messageText = lines.join('\n');
  const encoded = encodeURIComponent(messageText);
  const waUrl = `https://wa.me/${phone}?text=${encoded}`;

  // Open in new tab/window safely
  if (typeof window !== 'undefined') {
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  return waUrl;
};
