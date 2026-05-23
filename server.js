const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// ========== CREDENTIALS – Replace with your actual values ==========
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6Im1hbmFuLmdhcmcyMTAyQGdtYWlsLmNvbSIsInBhcGVyMVVybCI6Imh0dHBzOi8vY2RuMy5kaWdpYWxtLmNvbS8vcGVyL2cyNi9wdWIvMzIwNDQvdG91Y2hzdG9uZS9Bc3Nlc3NtZW50UVBIVE1MTW9kZTEvLzMyMDQ0TzI2MS8zMjA0NE8yNjFTMUQ0NzY2LzE3NzkxMTY5NzkzMjAxNjM3LzI2NzA0NTA5NV8zMjA0NE8yNjFTMUQ0NzY2RTEuaHRtbCIsInBhcGVyMlVybCI6Imh0dHBzOi8vY2RuMy5kaWdpYWxtLmNvbS8vcGVyL2cyNi9wdWIvMzIwNDQvdG91Y2hzdG9uZS9Bc3Nlc3NtZW50UVBIVE1MTW9kZTEvLzMyMDQ0TzI2Mi8zMjA0NE8yNjJTMkQ0NzY3LzE3NzkxNzE0NzEzNDc5NTE5LzI2NzA0NTA5NV8zMjA0NE8yNjJTMkQ0NzY3RTEuaHRtbCMiLCJpYXQiOjE3Nzk1MDk3MjIsImV4cCI6MTc4MjEwMTcyMn0.GZsakEjkwbmmDmVcuE6HDESPcJD-F-bn9LyPQQ_EcN8';
const COOKIE = '_ga_XXJ8TV80S8=GS2.1.s1776232880$o11$g0$t1776232880$j60$l0$h0; _gcl_au=1.1.1068295148.1773403196; _ga=GA1.1.730946009.1754149225; _fbp=fb.1.1776791830941.984806216502564432; _ga_BRMFPTGJ2B=GS2.1.s1776791809$o21$g1$t1776791862$j7$l0$h1132293858; _clck=1toyojg%5E2%5Eg6a%5E0%5E2221; _ga_5WXRLYQ2V9=GS2.1.s1779540269$o92$g0$t1779540277$j52$l0$h0; _clsk=1oi2y4g%5E1779544315099%5E7%5E0%5Ev.clarity.ms%2Fcollect';
const MATHONGO_API = 'https://api-jee-adv-score-calculator.mathongo.com/score';

app.post('/api/score', async (req, res) => {
    try {
        const response = await fetch(MATHONGO_API, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${TOKEN}`,
                'Cookie': COOKIE,
                'Accept': 'application/json, text/plain, */*'
            },
            body: JSON.stringify(req.body)
        });
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));