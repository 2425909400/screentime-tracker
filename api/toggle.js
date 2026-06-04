module.exports = function handler(req, res) {
  const app = req.query.app;

  if (!app) {
    return res.status(200).json({ message: 'screentime tracker is running' });
  }

  const now = new Date().toISOString();
  return res.status(200).json({ app: app, status: 'open', time: now });
};
