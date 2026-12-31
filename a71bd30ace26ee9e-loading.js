// Trunk initializer (#735): fills the boot bar of #loading_text with the wasm's bytes. It measures
// against the size the build wrote into <meta name="nis-wasm-size"> (wasm-size.sh): Trunk's own
// total is the size before wasm-opt, and a host that compresses the wasm sends the compressed size
// as its length while the browser counts the bytes it inflates. A failed load keeps the page as it is.
export default function loading() {
  const size = Number(document.querySelector('meta[name="nis-wasm-size"]')?.content) || 0;
  const bar = document.querySelector('#loading_text [role="progressbar"]');
  let shown = 0;
  return {
    onProgress: ({ current }) => {
      if (!bar || !size) return;
      // Trunk's last call reports its own total: never step back.
      shown = Math.max(shown, Math.min(1, current / size));
      bar.firstElementChild.style.width = `${shown * 100}%`;
      bar.setAttribute('aria-valuenow', String(Math.floor(shown * 100)));
    },
  };
}
