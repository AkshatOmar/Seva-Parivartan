import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import 'dotenv/config';

import profileRouter     from './routes/profile';
import matchesRouter     from './routes/matches';
import connectionsRouter from './routes/connections';
import districtsRouter   from './routes/districts';
import { authMiddleware } from './middleware/auth';

const app  = express();
const PORT = process.env.PORT || 4000;

// Normalise FRONTEND_URL so a trailing slash in the env var
// (e.g. "https://example.vercel.app/") still matches the Origin header,
// which never has a trailing slash.
const frontendUrl = process.env.FRONTEND_URL?.replace(/\/+$/, '');

app.use(cors({
  origin: (origin, callback) => {
    if (
      !origin ||
      /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) ||
      origin === frontendUrl
    ) {
      return callback(null, true);
    }
    // Do NOT pass an Error here: Express would turn it into a 500 HTML
    // page. Returning false simply omits the CORS headers, so the
    // browser blocks cross-origin reads while same-origin requests
    // (the production setup, via the vercel.json /api/* rewrite)
    // keep working.
    return callback(null, false);
  },
  credentials: true,
}));
app.use(express.json());

// All routes require authentication (Supabase JWT validated by authMiddleware).
// The /api/auth/* routes from the old email/password system are removed —
// authentication now happens directly via Supabase OAuth on the frontend.
app.use('/api/profile',     authMiddleware, profileRouter);
app.use('/api/matches',     authMiddleware, matchesRouter);
app.use('/api/connections', authMiddleware, connectionsRouter);
app.use('/api/districts',   authMiddleware, districtsRouter);

app.get('/health', (_req, res) => { res.json({ ok: true }); });

// JSON error handler — never leak Express's default HTML error page,
// which the frontend cannot parse.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => console.log(`API running on :${PORT}`));
export default app;
