const DEFAULT_PDFJS_VERSION = '5.4.296';

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-pdfjs-src="${src}"]`);
    if (existing) {
      if (existing.dataset && existing.dataset.pdfjsLoaded === 'true') return resolve();
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', (e) => reject(e));
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.setAttribute('data-pdfjs-src', src);
    s.onload = () => { try { s.dataset.pdfjsLoaded = 'true'; } catch (e) {} resolve(); };
    s.onerror = (e) => reject(new Error(`Failed to load script: ${src}`));
    document.head.appendChild(s);
  });
}

let loaderState = { loaded: false, loading: false, promise: null };

async function ensurePdfJsLoaded() {
  if (loaderState.loaded) return;
  if (loaderState.loading) return loaderState.promise;
  loaderState.loading = true;
  const pkgVersion = DEFAULT_PDFJS_VERSION;
  const base = `https://unpkg.com/pdfjs-dist@${pkgVersion}/build`;
  const scriptUrl = `${base}/pdf.min.js`;
  const workerUrl = `${base}/pdf.worker.min.js`;
  loaderState.promise = (async () => {
    try {
      await loadScript(scriptUrl);
      const pdfjs = window.pdfjsLib || window['pdfjs-dist/build/pdf'];
      if (!pdfjs) throw new Error('pdfjs global not found after loading script');
      try {
        pdfjs.GlobalWorkerOptions = pdfjs.GlobalWorkerOptions || {};
        pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
      } catch (e) {}
      loaderState.loaded = true;
      loaderState.loading = false;
      return true;
    } catch (err) {
      loaderState.loading = false;
      console.error('Failed to load pdf.js from CDN', err);
      throw err;
    }
  })();
  return loaderState.promise;
}

export async function setupPDFWorker() {
  try {
    await ensurePdfJsLoaded();
    return true;
  } catch (e) {
    return false;
  }
}

export async function processPDF(file) {
  try {
    await ensurePdfJsLoaded();
    const pdfjs = window.pdfjsLib || window['pdfjs-dist/build/pdf'];
    if (!pdfjs) throw new Error('pdfjs not available');
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    const maxPages = pdf.numPages;
    const pageTextPromises = [];
    for (let i = 1; i <= maxPages; i++) {
      pageTextPromises.push(
        pdf.getPage(i).then(async (page) => {
          const textContent = await page.getTextContent();
          const strings = (textContent.items || []).map((it) => it.str || '');
          return strings.join(' ');
        })
      );
    }
    const pagesText = await Promise.all(pageTextPromises);
    const fullText = pagesText.join('\n');
    try { pdf.destroy && pdf.destroy(); } catch (e) {}
    return fullText;
  } catch (error) {
    console.error('processPDF error:', error);
    return 'PDF_PROCESSING_FAILED';
  }
}
