# Hired in France

**Practise your interview with a recruiter who is ten feet tall. The better you answer, the smaller they get.**

A Claude skill for international students looking for an internship, an apprenticeship or a first job in France.

## What it does

- **A mock interview that talks.** A 3D recruiter asks questions about *your* CV and *your* job offer, out loud, in French or English. Answer with your voice. They nod, look at their watch, and ask again when you stay vague.
- **They shrink.** Each time you say something they hoped to hear, a block with that word lands on the desk and they get smaller. Cover everything and you end up face to face.
- **Real feedback.** One button copies your answers for Claude, who tells you the two things to change first.
- **Your CV, French style.** Same true facts, in the shape recruiters here expect.
- **Your diploma, explained.** So "What is that worth in France?" gets a clear answer.
- **Can I work?** The rules for your situation, with the official link, and a note for the employer.

## Try it

1. Download `hired-in-france.zip`.
2. In Claude, open the settings, find the Skills section and upload the zip.
3. Start a chat, add your CV and the job offer, and say one of these:
   - "I have an interview on Thursday. Build me the interview."
   - "Make my CV work for France."
   - "How do I explain my diploma to a French recruiter?"

Just want to look? Open `demo/demo.html` (English) or `demo/demo-fr.html` (French, with translations) in Chrome or Edge, online.

The landing page is `index.html`. It works once the repository is published with GitHub Pages, or on your computer with a double click.

**The browser asks for the microphone at every question?** That happens when a page is opened as a file. With Node installed, run `node hired-in-france/scripts/serve.mjs demo/demo.html` and open http://localhost:8123.

## Good to know

- Speech recognition comes from your browser, which may send your voice to its maker to turn it into text. The page itself doesn't record your voice. You can always type.
- It works best in Chrome and Edge. The voice depends on your computer: Edge often has the most natural ones.
- The page spots keywords. It can't tell a good answer from a bad one. That's what Claude is for.
- The recruiters are invented. The video has no sound.
- Work rules change. Check the official links before you sign anything. This is a student project, not legal advice.

See [CONTRIBUTING.md](CONTRIBUTING.md) to add a question you were really asked.
