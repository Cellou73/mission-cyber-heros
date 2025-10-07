(function(){
  const totalStages = 10;
  const startBtn = document.getElementById('startBtn');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      if (!localStorage.getItem('mission_start_time')) localStorage.setItem('mission_start_time', Date.now());
      localStorage.setItem('unlocked_stage_1', '1');
      window.location = 'stage1.html';
    });
  }
  if (window.location.pathname.endsWith('finish.html')) {
    if (!localStorage.getItem('unlocked_stage_10')) {
      alert("Accès non autorisé — termine toutes les étapes avant d'arriver ici.");
      window.location = 'index.html';
    }
  }
  document.querySelectorAll('.progress-fill').forEach(el => {
    const txt = document.querySelector('.progress-text');
    if (txt) {
      const m = txt.textContent.match(/Étape\s*(\d+)/i);
      if (m) {
        const c = Number(m[1]);
        el.style.width = Math.round((c / totalStages) * 100) + '%';
      }
    }
  });
})();