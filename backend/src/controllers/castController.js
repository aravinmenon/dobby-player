/**
 * Mobile → TV cast sessions
 * Phone creates a short code; Smart TV / browser opens /cast/:code and plays the same stream.
 */

const sessions = new Map();

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function makeCode() {
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return code;
}

function purgeExpired() {
  const now = Date.now();
  for (const [code, session] of sessions.entries()) {
    if (session.expiresAt < now) sessions.delete(code);
  }
}

// POST /api/cast/session  { stream_url, title, poster_url?, position_seconds? }
exports.createSession = async (req, res) => {
  try {
    purgeExpired();
    const { stream_url, title, poster_url, position_seconds = 0 } = req.body || {};
    if (!stream_url) {
      return res.status(400).json({ success: false, message: 'stream_url is required' });
    }

    let code = makeCode();
    while (sessions.has(code)) code = makeCode();

    const session = {
      code,
      stream_url,
      title: title || 'StreamStar Cast',
      poster_url: poster_url || null,
      position_seconds: Number(position_seconds) || 0,
      is_playing: true,
      status: 'WAITING_FOR_TV',
      created_at: new Date().toISOString(),
      expiresAt: Date.now() + 2 * 60 * 60 * 1000,
      updated_at: new Date().toISOString()
    };

    sessions.set(code, session);

    res.status(201).json({
      success: true,
      message: 'Cast session created. Open this code on your TV browser.',
      data: {
        code,
        cast_url: `/cast/${code}`,
        expires_in_minutes: 120,
        ...session
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/cast/:code
exports.getSession = async (req, res) => {
  try {
    purgeExpired();
    const code = String(req.params.code || '').toUpperCase();
    const session = sessions.get(code);
    if (!session) {
      return res.status(404).json({ success: false, message: 'Cast session not found or expired' });
    }
    if (session.status === 'WAITING_FOR_TV') {
      session.status = 'CONNECTED';
      session.updated_at = new Date().toISOString();
    }
    res.json({ success: true, data: session });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/cast/:code  { position_seconds?, is_playing?, stream_url?, title? }
exports.updateSession = async (req, res) => {
  try {
    purgeExpired();
    const code = String(req.params.code || '').toUpperCase();
    const session = sessions.get(code);
    if (!session) {
      return res.status(404).json({ success: false, message: 'Cast session not found or expired' });
    }

    const { position_seconds, is_playing, stream_url, title, poster_url } = req.body || {};
    if (position_seconds !== undefined) session.position_seconds = Number(position_seconds) || 0;
    if (typeof is_playing === 'boolean') session.is_playing = is_playing;
    if (stream_url) session.stream_url = stream_url;
    if (title) session.title = title;
    if (poster_url !== undefined) session.poster_url = poster_url;
    session.updated_at = new Date().toISOString();
    sessions.set(code, session);

    res.json({ success: true, data: session });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/cast/:code
exports.endSession = async (req, res) => {
  try {
    const code = String(req.params.code || '').toUpperCase();
    sessions.delete(code);
    res.json({ success: true, message: 'Cast ended' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
