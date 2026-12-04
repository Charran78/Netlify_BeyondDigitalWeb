import { useState, useRef } from 'react';
import { Upload, Sparkles, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';

export default function CVEvaluator() {
  const [status, setStatus] = useState('idle'); // idle | loading | done | error
  const [evaluation, setEvaluation] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef(null);

  const extractTextFromPDF = async (file) => {
    // Carga dinámica de pdf.js desde CDN para no inflar el bundle
    if (!window.pdfjsLib) {
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        script.onload = () => {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          resolve();
        };
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      fullText += textContent.items.map((item) => item.str).join('\n') + '\n';
    }
    return fullText.trim();
  };

  const handleFile = async (file) => {
    if (!file) return;
    setStatus('loading');
    setErrorMsg('');
    setEvaluation(null);

    try {
      let text;
      if (file.type === 'application/pdf') {
        text = await extractTextFromPDF(file);
      } else if (file.type === 'text/plain') {
        text = await file.text();
      } else {
        throw new Error('Formato no soportado. Sube un PDF o un TXT.');
      }

      if (text.length < 50) {
        throw new Error('El CV parece estar vacío o es una imagen escaneada (no tiene texto seleccionable).');
      }

      const res = await fetch('/.netlify/functions/evaluate-cv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cvText: text }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Error al evaluar el CV.');
      }

      const data = await res.json();
      setEvaluation(data);
      setStatus('done');
    } catch (err) {
      setErrorMsg(err.message);
      setStatus('error');
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files?.[0]);
  };

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-6">
      {/* Zona de subida */}
      {status === 'idle' && (
        <div
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileInputRef.current?.click()}
          className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-[var(--line)] py-16 text-center transition-colors hover:border-[var(--accent)]"
        >
          <Upload size={36} className="text-[var(--ink-muted)]" />
          <p className="font-medium text-[var(--ink)]">Arrastra tu CV aquí o haz clic para subirlo</p>
          <p className="text-xs text-[var(--ink-muted)]">PDF o TXT · el análisis se ejecuta con IA, no se almacena tu archivo</p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>
      )}

      {/* Loading */}
      {status === 'loading' && (
        <div className="flex flex-col items-center gap-4 py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--line)] border-t-[var(--accent)]" />
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            Evaluando tu perfil con Groq…
          </p>
        </div>
      )}

      {/* Error */}
      {status === 'error' && (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <AlertTriangle size={32} className="text-[var(--accent)]" />
          <p className="font-medium text-[var(--ink)]">{errorMsg}</p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-2 rounded-md border border-[var(--line)] px-4 py-2 text-sm hover:border-[var(--accent)]"
          >
            Reintentar
          </button>
        </div>
      )}

      {/* Resultados */}
      {status === 'done' && evaluation && (
        <div className="space-y-6">
          {/* Score */}
          <div className="flex items-center justify-between rounded-xl bg-[var(--bg-card)] p-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                Puntuación de empleabilidad
              </p>
              <p className="font-display text-4xl font-bold text-[var(--accent)]">
                {evaluation.score}
                <span className="text-lg text-[var(--ink-muted)]">/100</span>
              </p>
            </div>
            <p className="max-w-xs text-right text-sm italic text-[var(--ink-muted)]">
              “{evaluation.verdict}”
            </p>
          </div>

          {/* Fortalezas y brechas */}
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                <CheckCircle2 size={16} className="text-green-600" /> Fortalezas
              </h4>
              <div className="space-y-2">
                {evaluation.strengths.map((s, i) => (
                  <div key={i} className="rounded-lg border border-green-200 bg-green-50/50 p-3">
                    <p className="text-xs font-bold text-green-800">{s.title}</p>
                    <p className="mt-1 text-xs text-green-900/80">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                <AlertTriangle size={16} className="text-amber-600" /> Áreas de mejora
              </h4>
              <div className="space-y-2">
                {evaluation.gaps.map((g, i) => (
                  <div key={i} className="rounded-lg border border-amber-200 bg-amber-50/50 p-3">
                    <p className="text-xs font-bold text-amber-800">{g.title}</p>
                    <p className="mt-1 text-xs text-amber-900/80">{g.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recomendaciones y roles */}
          <div className="rounded-xl bg-[var(--bg-card)] p-5">
            <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
              <Sparkles size={16} className="text-[var(--accent)]" /> Plan de acción
            </h4>
            <ul className="space-y-2">
              {evaluation.recommendations.map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[var(--ink-muted)]">
                  <ArrowRight size={14} className="mt-1 shrink-0 text-[var(--accent)]" /> {r}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              Roles compatibles:
            </span>
            {evaluation.fitRoles.map((r) => (
              <span
                key={r}
                className="rounded-full border border-[var(--line)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--ink)]"
              >
                {r}
              </span>
            ))}
          </div>

          <button
            onClick={() => setStatus('idle')}
            className="w-full rounded-md border border-[var(--line)] py-2 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Evaluar otro CV
          </button>
        </div>
      )}
    </div>
  );
}
