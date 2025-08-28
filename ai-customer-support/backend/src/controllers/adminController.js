import FAQ from "../models/FAQ.js";

export const uploadFAQ = async (req, res) => {
  try {
    const { question, answer } = req.body;
    const faq = new FAQ({ question, answer });
    await faq.save();
    res.json(faq);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
