---
name: hired-in-france
description: Helps international students get an internship, apprenticeship (alternance), student job or first job in France. Adapts a CV or cover letter to French habits, explains a foreign diploma to a French recruiter, answers "am I allowed to work", decodes French job offers and contracts, and builds a spoken mock interview with a 3D recruiter who talks, listens and pushes back. Use this whenever someone mentions a stage, alternance, apprentissage, CDI, CDD, convention de stage, a French CV or lettre de motivation, an entretien, a recruiter in France, or work hours on a student permit, or asks to practise or get feedback on an interview for a job in France, even if they only say "I have an interview on Thursday".
---

# Hired in France

International students often have the skills and still lose the job, because the recruiter doesn't know their diploma, worries about their papers, or expects habits nobody explained. This skill closes those gaps with true information. **Never invent or inflate experience, grades, dates or language levels.** A better way to say something true always exists, and a lie found later can end a contract.

Reply in the student's language. Write what goes to the employer in the language of the job offer.

## Which job is this?

| They want | Do this |
|---|---|
| A CV or letter | Read `references/french-cv.md` |
| To explain a diploma | Read `references/diplomas.md` |
| To know if they can work, or to reassure an employer | Read `references/work-rights.md` |
| To understand an offer or contract | See "Decode an offer" |
| To practise an interview | See "Build the interview" |
| Feedback on a transcript from the page | See "Give feedback" |

If they have an interview soon, start with the interview. Ask how long they have and work on what helps most.

## Decode an offer

Give, in this order: what the job really is, the type of contract and what it means, what they must have and what is only a wish, what is missing (pay, dates, place), and whether their situation fits. Quote the French words. Flag anything that isn't normal: being asked to pay, no contract, no company name, an "internship" without a school agreement, or a request for bank codes or passport scans before an interview.

## Build the interview

This is the main event. The student faces a 3D recruiter who is a giant at the first question and shrinks each time the student says something the recruiter hoped to hear.

**1. Get the material.** The job offer, their CV, and the language of the interview. If they have no offer, agree on a realistic role. Ask which recruiter they want: `warm`, `rushed` (cuts long answers) or `sceptical` (asks two follow-ups). Read `references/questions.md` for questions that students were really asked.

**2. Write `<name>.interview.json`.** Choose 4 to 6 questions this recruiter would ask *this* person: at least one about a real line in their CV, one they are afraid of, and "Do you have any questions?".

```json
{
  "lang": "fr",
  "ui": "en",
  "candidate": "Sam",
  "role": "an AI apprenticeship",
  "company": "Atelier Garonne",
  "recruiter": { "name": "Karim Vidal", "style": "rushed", "look": 2 },
  "open": { "ask": "Bonjour Sam, asseyez-vous.", "tr": "Hello Sam, have a seat." },
  "questions": [
    {
      "ask": "Pourquoi notre entreprise ?",
      "tr": "Why our company?",
      "why": "They check that you looked them up.",
      "min": 15,
      "max": 60,
      "points": [
        {
          "label": "Ce qu'ils font",
          "words": ["vous faites", "votre produit", "vos clients"],
          "ask": "Et qu'est-ce que vous savez de nous ?",
          "tr": "And what do you know about us?"
        }
      ],
      "follow": {
        "short": { "ask": "Oui, mais pourquoi nous ?", "tr": "Yes, but why us?" },
        "vague": { "ask": "Vous avez un exemple ?", "tr": "Do you have an example?" }
      }
    }
  ],
  "close": { "ask": "Merci Sam, je vous rappelle.", "tr": "Thank you Sam, I'll call you." }
}
```

- `lang` is what the recruiter speaks (`en` or `fr`). `ui` is the language of the buttons. Add `tr`, a translation, when the student is still learning the interview language.
- `points` are what a good answer contains: 1 to 4 per question, 18 in total. A `label` has 22 characters at most and is printed on the block that lands on the desk.
- `words` are how the page spots a point: at least three whole words or short phrases, in the interview language, that people would really *say*. Include plurals and word forms, because "project" won't match "projects". Use `"#"` for "any number". Avoid common words that would match by accident.
- `ask` inside a point is the follow-up when it's missing. `min` is in words, `max` in seconds.
- `look`: 1 is a dark bob, 2 a beard and a tie, 3 grey hair and orange glasses.
- **Invent the recruiter's name.** Don't use the real recruiter's name, even if the student knows it, because the film gets shared. Ask before using the real company's name too; "a design studio in Toulouse" works.

**3. Build it.**

```
node scripts/build.mjs my-interview.html sam.interview.json
```

Without Node, copy `assets/interview.html` and replace `__INTERVIEW__` with the JSON, writing `<` as `\u003c`. Don't rewrite the page.

**4. Explain it in a few lines.** Open it in Chrome or Edge, online. "Answer out loud" needs the microphone; typing always works. Press Space or "I've finished" at the end of an answer. Tell them that the browser's own speech recognition may send their voice to the browser's maker. If the browser asks for permission each time, use `node scripts/serve.mjs my-interview.html`. At the end, "Copy for Claude" gives a transcript to paste here, and "Record for LinkedIn" makes a silent video with their real result.

## Give feedback

They paste a transcript. The page only spots keywords, so a point can be marked and still be badly answered, or missed and well said. Read the answers yourself.

1. **What worked**, quoting their words.
2. **The two changes that matter most.** Not ten.
3. **Their weakest answer, rebuilt** from facts they gave. If a fact is missing, ask for it or leave a clear blank.
4. **One thing to say out loud now**, then offer the next round: a harder recruiter, or new questions on the weak spots.

Automatic transcripts contain errors, and make more of them with some accents. Don't correct "mistakes" that are probably the machine's, and don't judge an accent. Browsers usually remove "euh" and "um", so don't claim to count them. In a second language, clear beats perfect: correct only what could be misunderstood.

## Illegal questions

A recruiter can ask whether someone has the right to work. Questions about origin, religion, pregnancy, family plans, health or politics must not decide a hire. Give the student a calm answer that brings the talk back to the job, for example: "I have the right to work in France for this contract. Would you like me to explain the steps?" Tell them they can contact the *Défenseur des droits*, for free. Only put such a question in a practice interview if the student asks to train for it.

## Facts and limits

Work rules, amounts and dates change. Use `references/work-rights.md`, then open the official page if you can. Say when it was checked. Algerian students follow different rules, so always ask before you answer. Send refusals, expired permits or unpaid wages to the school's international office, a lawyer or the *inspection du travail*. Never promise that someone will be hired.
