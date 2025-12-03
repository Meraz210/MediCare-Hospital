// Small adapter layer so the page can run when elementSdk isn't available (local dev)
window.elementSdk = window.elementSdk || null;
window.elementSdk = window.elementSdk || {
  init: function(opts) {
    // call onConfigChange with defaultConfig so app initializes
    if (opts && typeof opts.onConfigChange === 'function') {
      opts.onConfigChange(opts.defaultConfig || {});
    }
    return {
      setConfig: function() {},
      config: opts.defaultConfig || {}
    };
  }
};

// dataSdk stub (if needed)
window.dataSdk = window.dataSdk || {
  // add methods used by your app here
};
