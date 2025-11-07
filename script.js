document.addEventListener('DOMContentLoaded',()=>{
  // year
  const y = document.getElementById('y');
  if(y) y.textContent = new Date().getFullYear();

  // simple form handler (no backend) — replace with your endpoint as needed
  const form = document.getElementById('leadForm');
  const hint = document.getElementById('formHint');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      // basic validation
      if(!data.name || !data.email || !data.steam){
        alert('請填寫姓名、Email 與蒸汽需求。');
        return;
      }
      // In production, post to your API endpoint here.
      // fetch('/api/leads', {method:'POST', body: JSON.stringify(data)})
      //   .then(res=>res.json()).then(...);
      hint.textContent = '已收到！我們會盡快與您聯繫。';
      form.reset();
    });
  }
});
// Helper: set Google Apps Script Web App URL at runtime (for Vercel / GitHub Pages)
window.setGASWebhook = function(url){ localStorage.setItem('GAS_WEB_APP_URL', url); alert('已設定 GAS Web App URL'); }
