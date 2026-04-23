export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).end();
  }

  console.log("Webhook recebido:", req.body);

  return res.status(200).json({ received: true });
}