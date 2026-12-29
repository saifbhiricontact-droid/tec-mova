import { config } from '../data/config';
import { moneyText, pick, useT, type Lang } from '../i18n';
import { useShop, type Item } from '../store/shop';
import { Icon } from './Icon';
import { Button, Modal } from './ui';

/** Opens WhatsApp with a prepared message, or explains that the number is still missing. */
export function useWhatsApp() {
  const { setChat } = useShop();
  return (message: string) => { if (config.whatsapp) location.href = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`; else setChat(message); };
}
export const orderMessage = (items: Item[], hello: string, lang: Lang) =>
  [hello, ...items.map((i) => `• ${i.line.qty} × ${i.product.name} (${[pick(lang, i.product.colors.find((c) => c.id === i.line.color)!.name), i.line.option].filter(Boolean).join(', ')}) ${moneyText(i.unit * i.line.qty, lang)}`)].join('\n');

export function WhatsAppButton() {
  const { t } = useT(); const ask = useWhatsApp(); const { chat, setChat } = useShop();
  return (<>
    <button type="button" className="wa" onClick={() => ask(t('waHello'))}><Icon n="chat" /><span>WhatsApp</span></button>
    <Modal open={chat !== null} onClose={() => setChat(null)} title={t('waTitle')}>
      <p>{t('waMissing')}</p><blockquote className="bubble">{chat}</blockquote>
      <p className="muted"><bdi dir="ltr">+216 XX XXX XXX</bdi></p>
      <Button variant="dark" onClick={() => setChat(null)}>{t('close')}</Button>
    </Modal>
  </>);
}
