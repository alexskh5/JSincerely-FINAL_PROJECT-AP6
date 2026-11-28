// Escape text before placing it in an HTML template, including names and code.
export const escapeHTML = value => {
  const entities = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };

  return String(value).replace(/[&<>"']/g, character => entities[character]);
};
