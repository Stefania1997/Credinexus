import { useEffect } from 'react';

const BASE = 'CrediNexus | Soluciones financieras a tu medida';

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | CrediNexus` : BASE;
    return () => {
      document.title = BASE;
    };
  }, [title]);
}