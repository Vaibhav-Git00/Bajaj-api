const axios = require("axios");

const EMAIL = process.env.EMAIL;
const GEMINI_KEY = process.env.GEMINI_KEY;


// health
const healthCheck = (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
};


// main logic
const handleBFHL = async (req, res, next) => {
  try {
    const body = req.body;

    if (!body || Object.keys(body).length === 0) {
      return res.status(400).json({ is_success: false });
    }

    // fibonacci
    if (body.fibonacci !== undefined) {
      const n = body.fibonacci;

      if (typeof n !== "number" || n < 0) {
        return res.status(400).json({ is_success: false });
      }

      let series = [0, 1];
      for (let i = 2; i < n; i++) {
        series.push(series[i - 1] + series[i - 2]);
      }

      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: series.slice(0, n)
      });
    }

    // prime
    if (body.prime !== undefined) {
      const arr = body.prime;
      if (!Array.isArray(arr))
        return res.status(400).json({ is_success: false });

      const primes = arr.filter(num => {
        if (num < 2) return false;
        for (let i = 2; i * i <= num; i++) {
          if (num % i === 0) return false;
        }
        return true;
      });

      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: primes
      });
    }

    // hcf
    if (body.hcf !== undefined) {
      const arr = body.hcf;
      if (!Array.isArray(arr))
        return res.status(400).json({ is_success: false });

      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      let result = arr[0];

      for (let i = 1; i < arr.length; i++) {
        result = gcd(result, arr[i]);
      }

      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: result
      });
    }

    // lcm
    if (body.lcm !== undefined) {
      const arr = body.lcm;
      if (!Array.isArray(arr))
        return res.status(400).json({ is_success: false });

      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      const lcm = (a, b) => (a * b) / gcd(a, b);

      let result = arr[0];
      for (let i = 1; i < arr.length; i++) {
        result = lcm(result, arr[i]);
      }

      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: result
      });
    }

    // AI
    if (body.AI !== undefined) {
      const question = body.AI + " answer in one word only";

      const url =
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

      const response = await axios.post(
        `${url}?key=${GEMINI_KEY}`,
        {
          contents: [{ parts: [{ text: question }] }]
        },
        { headers: { "Content-Type": "application/json" } }
      );

      let text =
        response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!text) return res.status(500).json({ is_success: false });

      text = text.replace(/[^a-zA-Z ]/g, "").trim();
      const words = text.split(" ");
      const finalWord = words[words.length - 1];

      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: finalWord
      });
    }

    return res.status(400).json({ is_success: false });

  } catch (err) {
    next(err);
  }
};

module.exports = { healthCheck, handleBFHL };
