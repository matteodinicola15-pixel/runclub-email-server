import express from "express";
import cors from "cors";
import { Resend } from "resend";

const app = express();
app.use(cors());
app.use(express.json());

const resend = new Resend("re_M7g7eUvo_FJFwmB9HQDA39henbimCmW1F");

app.post("/send-email", async (req, res) => {
  const { to, subject, html, text } = req.body;

  try {
    const data = await resend.emails.send({
      from: "RunClub <onboarding@resend.dev>",
      to,
      subject,
      html,
      text
    });

    res.json({ ok: true, data });
  } catch (err) {
    console.error("ERRORE RESEND:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server email attivo");
});
