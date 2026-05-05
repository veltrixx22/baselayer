import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { Resend } from 'resend';
import dotenv from 'dotenv';

dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for reservations and email sending
  app.post("/api/reserve", async (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: "Nome e e-mail são obrigatórios." });
    }

    try {
      console.log(`Nova reserva recebida: ${name} (${email})`);

      // Se você tiver uma chave RESEND_API_KEY, isso enviará um e-mail real.
      // Caso contrário, apenas simulamos o sucesso.
      if (process.env.RESEND_API_KEY) {
        await resend.emails.send({
          from: 'Base Layer <onboarding@resend.dev>', // Verifique o domínio no Resend
          to: email,
          subject: 'Confirmação de Reserva - Base Layer',
          html: `
            <div style="font-family: sans-serif; background-color: #000; color: #fff; padding: 40px; text-align: center;">
              <h1 style="font-size: 24px; letter-spacing: 2px; text-transform: uppercase;">Reserva Confirmada</h1>
              <p style="color: #888;">Olá ${name},</p>
              <p>Sua entrada na lista prioritária da <strong>Base Layer</strong> foi confirmada com sucesso.</p>
              <div style="margin: 30px 0; padding: 20px; border: 1px solid #333;">
                <p style="font-size: 14px; margin: 0;">Você receberá seu código de acesso exclusivo 24h antes do lançamento oficial.</p>
              </div>
              <p style="font-size: 10px; color: #444; text-transform: uppercase; letter-spacing: 3px; margin-top: 50px;">
                Base Layer — Estética Streetwear Premium
              </p>
            </div>
          `
        });
        console.log(`E-mail de confirmação enviado para ${email}`);
      } else {
        console.warn("RESEND_API_KEY não encontrada. E-mail simulado.");
      }

      res.status(200).json({ status: "success", message: "Reserva confirmada e e-mail enviado." });
    } catch (error) {
      console.error("Erro ao processar reserva:", error);
      res.status(500).json({ error: "Erro interno ao processar sua reserva." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
