import crypto from "crypto";

export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  try {

    const API_KEY = process.env.API_KEY;
    const API_SECRET = process.env.API_SECRET;

    const bodyData = {
      amount: req.body.amount,
      callbackUrl: "https://SEU-DOMINIO.com/api/webhook",
      externalId: "order_" + Date.now()
    };

    const bodyString = JSON.stringify(bodyData);

    const timestamp = Math.floor(Date.now() / 1000).toString();

    const signature = crypto
      .createHmac("sha256", API_SECRET)
      .update(timestamp + "." + bodyString)
      .digest("hex");

    const response = await fetch(
      "https://api.credpix.finance/v2/payment/create",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
          "X-CredPix-Timestamp": timestamp,
          "X-CredPix-Signature": signature
        },
        body: bodyString
      }
    );

    const result = await response.json();

    return res.status(200).json(result);

  } catch (error) {
    return res.status(500).json({
      error: "Erro ao criar PIX",
      details: error.message
    });
  }
}