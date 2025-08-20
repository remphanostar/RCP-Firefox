// Load the existing floating icon script
const script = document.createElement('script');
script.src = browser.runtime.getURL('assets/floatingIcon.ts-CJpmuZwW.js');
script.onload = function() {
  this.remove();
};
(document.head || document.documentElement).appendChild(script);

// Forward messages to the background script
window.addEventListener('message', (event) => {
  if (event.source !== window || !event.data.type) return;
  
  if (event.data.type === 'RCP_MESSAGE') {
    browser.runtime.sendMessage(event.data.payload).then(response => {
      window.postMessage({
        type: 'RCP_RESPONSE',
        response: response
      }, '*');
    });
  }
});