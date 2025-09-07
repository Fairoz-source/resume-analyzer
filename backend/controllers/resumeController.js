const pool = require('../config/db');
const pdf = require('pdf-parse');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const resumeBuffer = req.file.buffer;
    const parsed = await pdf(resumeBuffer);
    const resumeText = parsed.text;

    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `Analyze this resume text and return structured JSON.
    Resume Text: ${resumeText}`;

    const result = await model.generateContent(prompt);
    const json = JSON.parse(result.response.text());

    await pool.query(
      'INSERT INTO resumes (file_name, name, email, phone, linkedin_url, portfolio_url, summary, work_experience, education, technical_skills, soft_skills, resume_rating, improvement_areas, upskill_suggestions) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)',
      [req.file.originalname, json.name, json.email, json.phone, json.linkedin_url, json.portfolio_url, json.summary, JSON.stringify(json.work_experience), JSON.stringify(json.education), JSON.stringify(json.technical_skills), JSON.stringify(json.soft_skills), json.resume_rating, json.improvement_areas, JSON.stringify(json.upskill_suggestions)]
    );

    res.json(json);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Resume analysis failed' });
  }
};

const getAllResumes = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM resumes ORDER BY uploaded_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching resumes' });
  }
};

const getResumeById = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query('SELECT * FROM resumes WHERE id=$1', [id]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching resume' });
  }
};

module.exports = { uploadResume, getAllResumes, getResumeById };
