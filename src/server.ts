import express from 'express';

const app = express();

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use(express.json());

app.post('/echo', (req, res) => {
  res.status(200).json(req.body);
});

// TODO: add POST /echo — see task brief.

const PORT = Number(process.env.PORT ?? 3000);
app.listen(PORT, () => {
  console.log(`listening on ${PORT}`);
});
