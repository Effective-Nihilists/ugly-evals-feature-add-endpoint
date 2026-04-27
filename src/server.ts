import express from 'express';

const app = express();

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

// TODO: add POST /echo — see task brief.

const PORT = Number(process.env.PORT ?? 3000);
app.listen(PORT, () => {
  console.log(`listening on ${PORT}`);
});
