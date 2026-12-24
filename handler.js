module.exports = async (req) => ({ status: 200, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ok: true, hello: 'gregale', method: req.method, path: req.path }) });
