(function (root, factory) {
  const api = factory(typeof module === 'object' && module.exports ? require('./research.js') : root.LearningResearch);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.VaultBridge = api;
})(globalThis, function (R) {
  'use strict';
  const ENDPOINT = 'http://127.0.0.1:8766';
  async function request(path, token, payload, fetcher = globalThis.fetch) {
    if (typeof token !== 'string' || !/^[A-Za-z0-9_-]{32,128}$/.test(token)) throw Error('請先輸入本機工具的配對碼。');
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetcher(ENDPOINT+path, {method: payload ? 'POST' : 'GET', mode:'cors', credentials:'omit', redirect:'error', cache:'no-store', signal:controller.signal, headers:{Authorization:'Bearer '+token, ...(payload?{'Content-Type':'application/json'}:{})}, ...(payload?{body:JSON.stringify(payload)}:{})});
      if (!response.ok) throw Error('本機工具拒絕操作，請檢查配對碼、網站來源及筆記是否相符。');
      return await response.json();
    } catch (error) {
      if (error.name === 'AbortError' || error instanceof TypeError) throw Error('無法連線本機工具。尚未刪除網站紀錄；請確認工具已啟動及瀏覽器允許本機連線。');
      throw error;
    } finally { clearTimeout(timer); }
  }
  async function connect(token, fetcher) {
    const status = await request('/status', token, null, fetcher);
    if (status.service !== 'learning-vault-bridge' || status.version !== 1 || typeof status.vault !== 'string' || !status.vault) throw Error('本機工具版本不相容。');
    return status;
  }
  async function remove(storage, eventId, options = {}, fetcher) {
    const record = R.read(storage).events.find(event => event.event_id === eventId);
    if (!record) throw Error('此筆研究紀錄已不存在，請重新整理。');
    let result = null;
    if (options.includeObsidian) {
      const payload = {vault:options.vault, schema_version:record.schema_version, course_id:record.course_id, event_id:record.event_id, source_event_sha256:await R.eventDigest(record)};
      result = await request('/trash', options.token, payload, fetcher);
      if (result.ok !== true || result.event_id !== record.event_id || result.vault !== options.vault || !Number.isInteger(result.moved) || result.moved < 0 || !['trashed','not-found'].includes(result.status) || (result.status==='not-found' && result.moved !== 0) || (result.status==='trashed' && result.moved < 1)) throw Error('本機回覆無法確認，網站紀錄仍保留；請在 Obsidian 檢查。');
    }
    try { R.remove(storage, eventId); }
    catch (error) { throw Error(result ? 'Obsidian 已處理，但網站紀錄未能刪除。請重新整理後再檢查。' : error.message); }
    return result;
  }
  return {ENDPOINT, connect, remove};
});
