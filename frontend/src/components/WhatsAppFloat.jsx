import { BUSINESS, buildWhatsAppUrl } from '../lib/constants';

export default function WhatsAppFloat() {
  function handleClick(e) {
    e.preventDefault();
    window.open(
      buildWhatsAppUrl(
        BUSINESS.whatsapp,
        'Hello Effah Global! I would like to learn more about your services.'
      ),
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <a
      href={`https://wa.me/${BUSINESS.whatsapp}`}
      className="whatsapp-float"
      id="whatsappButton"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Effah Global on WhatsApp"
      onClick={handleClick}
    >
      <span className="whatsapp-icon">✆</span>
      <span>Let's Chat</span>
    </a>
  );
}
