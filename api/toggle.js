const data = {};

export default function handler(req, res) {
  const { app } = req.query;
  
  if (!app) {
    return res.status(400).json({ error: 'need app name' });
  }

  if (req.method === 'GET' && req.url.includes('/api/toggle')) {
    const now = new Date().toISOString();
    
    if (!data[app]) {
      data[app] = { status: 'closed', logs: [] };
    }

    const newStatus = data[app].status === 'closed' ? 'open' : 'closed';
    data[app].status = newStatus;
    data[app].logs.push({ status: newStatus, time: now });

    return res.json({ app, status: newStatus, time: now });
  }

  return res.json({ apps: data });
}
