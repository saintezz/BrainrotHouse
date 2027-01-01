/* ==========================================================================
   Brainrot House — Liquid Glass Auto Controller (Always Max, No Settings UI)
   ========================================================================== */
(function () {
  const MAX_CFG = {
    enabled: true,
    allModes: true,
    blur: 40,
    sat: 240,
    tint: 0.85,
    rim: 0.60,
    refract: 20,
    glow: 100,
    radius: 1.30
  };

  function applyMax() {
    const root = document.documentElement;
    root.setAttribute('data-liquid-glass', 'on');
    root.setAttribute('data-lg-all', 'on');
    root.setAttribute('data-lg-refract', 'on');

    root.style.setProperty('--lg-blur', `${MAX_CFG.blur}px`);
    root.style.setProperty('--lg-sat', `${MAX_CFG.sat}%`);
    root.style.setProperty('--lg-tint', String(MAX_CFG.tint));
    root.style.setProperty('--lg-rim', String(MAX_CFG.rim));
    root.style.setProperty('--lg-glow', String(MAX_CFG.glow / 100));
    root.style.setProperty('--lg-radius-scale', String(MAX_CFG.radius));
    root.style.setProperty('--lg-refract-scale', String(MAX_CFG.refract));
  }

  // Clear any legacy saved config so max settings always apply
  try {
    localStorage.removeItem('bh_liquid_glass_cfg_v1');
    localStorage.removeItem('bh_liquid_glass_cfg_v2');
    localStorage.removeItem('bh_liquid_glass_cfg_v3');
  } catch { /* ignore */ }

  window.LiquidGlass = {
    getConfig: () => ({ ...MAX_CFG })
  };

  applyMax();
})();
