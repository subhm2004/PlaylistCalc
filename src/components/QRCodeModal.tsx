import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface QRCodeModalProps {
  url: string;
  title: string;
  onClose: () => void;
}

export default function QRCodeModal({ url, title, onClose }: QRCodeModalProps) {
  const { t } = useLanguage();
  const [dataUrl, setDataUrl] = useState('');

  useEffect(() => {
    QRCode.toDataURL(url, { width: 256, margin: 2, color: { dark: '#18181b', light: '#ffffff' } })
      .then(setDataUrl)
      .catch(() => {});
  }, [url]);

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4 print:hidden" onClick={onClose}>
      <div className="card max-w-sm p-6 text-center" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">{t('qrCode')}</h3>
          <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600">
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mb-4 line-clamp-2 text-xs text-zinc-500">{title}</p>
        {dataUrl && <img src={dataUrl} alt="QR Code" className="mx-auto rounded-lg" />}
        <p className="mt-4 text-xs text-zinc-400">{t('scanQr')}</p>
        <button onClick={onClose} className="btn-secondary mt-4 w-full text-sm">{t('close')}</button>
      </div>
    </div>
  );
}
