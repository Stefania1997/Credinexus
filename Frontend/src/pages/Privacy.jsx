import LegalDocument from '../components/common/LegalDocument.jsx';
import { PRIVACY } from '../content/index.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

export default function Privacy() {
  useDocumentTitle('Política de Privacidad');
  return <LegalDocument doc={PRIVACY} />;
}