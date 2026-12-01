import { useEffect, useMemo, useState } from 'react';
import legacyDocument from './legacyDocument.html?raw';
import legacyScriptUrl from '../app.js?url';

function LegacyExperience() {
  const [loadError, setLoadError] = useState('');
  const markup = useMemo(() => {
    const documentMarkup = new DOMParser().parseFromString(legacyDocument, 'text/html');
    return documentMarkup.body.innerHTML;
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = legacyScriptUrl;
    script.onerror = () => setLoadError('SM-MATH could not load its learning tools. Please refresh the page.');
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <>
      {loadError && <p className="legacy-load-error" role="alert">{loadError}</p>}
      <div dangerouslySetInnerHTML={{ __html: markup }} />
    </>
  );
}

export default function App() {
  return <LegacyExperience />;
}
