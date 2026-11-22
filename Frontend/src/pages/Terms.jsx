import LegalDocument from '../components/common/LegalDocument.jsx';
import { TERMS } from '../content/index.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

export default function Terms() {
  useDocumentTitle('Términos y Condiciones');
  return <LegalDocument doc={TERMS} />;
}