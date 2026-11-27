# 2. AI-Assisted License Study

AI is a patient tutor that never gets tired of your questions. It can explain impedance matching at 1 a.m., turn a regulation into a plain sentence, generate a quiz, and pretend to be an elmer (a ham radio mentor) who asks you follow-up questions. It can also be confidently wrong. This chapter shows you how to get the first benefit without swallowing the second.

The method has three parts: **explain**, **retrieve**, and **verify**. AI is excellent at the first two and unreliable at the third, so you keep verification in human hands and official sources.

## Explain: turn a dense idea into plain English

Ask for an explanation at your level, then ask for a second explanation using an analogy from your own life. A registered nurse, for example, can ask AI to compare a tuned circuit to a fluid balance problem. The analogy does not have to be perfect; it just has to give your brain a hook.

Copy this prompt:

```text
You are a patient amateur radio instructor. Explain [topic] to a complete
beginner in under 200 words. Use one everyday analogy. Then list the three
facts I most need to remember for the US Technician exam. End by naming one
thing that is commonly misunderstood about this topic.
```

Replace `[topic]` with something small: "standing wave ratio," "why a dipole is cut to a fraction of a wavelength," "what a CTCSS tone does," or "the difference between simplex and a repeater."

Then ask a follow-up that forces precision:

```text
Now explain the same topic again, but this time tell me where the analogy
breaks down and what it would mislead me into believing.
```

That second question is where AI earns its keep. A tutor that only sounds confident is less useful than one that marks the edges of its own analogy.

## Retrieve: quiz yourself, not just read

Recognition is not recall. Reading an explanation feels good and teaches less than being asked to produce the answer. Use AI to generate short-answer questions, then answer them out loud before you look.

```text
Create 10 short-answer practice questions for the US Technician exam on
[band plans / electrical principles / operating practices]. Do not show the
answers yet. Ask them one at a time and wait for my reply. After each reply,
tell me whether I am correct, correct me gently, and give the official rule
or concept in one sentence.
```

Two rules make this work:

1. **Answer before you peek.** The struggle to recall is the learning.
2. **Say "I don't know" out loud.** AI can then teach the gap instead of grading a lucky guess.

For spaced repetition, ask AI to build a simple schedule:

```text
I can study 20 minutes a day for four weeks. Build a spaced-repetition plan
for the Technician question pool. Group topics into short daily sessions and
schedule reviews of earlier material. Keep each day under 20 minutes.
```

## Verify: keep the official pool and rules in charge

The US question pools are public. The National Conference of Volunteer Examiner Coordinators (NCVEC) publishes them, and study sites such as HamStudy and QRZ present the same questions with explanations. The exam itself is 35 questions, and you need 26 correct to pass each element.

AI does not have a guaranteed copy of the current pool, and it may invent a plausible question that is not on it. So:

- Treat AI-generated questions as practice for the concept, not as a preview of the exact exam.
- Check any frequency, power limit, or rule claim against the current pool, the ARRL chart, or Part 97.
- If AI says "the rule is..." and you cannot find it in an official source, do not memorize it. Flag it.

A good verification prompt:

```text
For each claim you just made, mark it as one of: (a) directly stated in
47 CFR Part 97, (b) a band-plan convention rather than a rule, or
(c) your best inference. If you are not certain, say "uncertain" instead of
guessing. Do not invent citations.
```

That prompt will not make AI infallible, but it surfaces the difference between a regulation and a habit. That difference matters enormously on the air. The full method is in [Verifying Rules Against ARRL and FCC](07-verifying-rules-arrl-fcc.md).

## Studying after you pass

The exam is a gate, not a graduation. Most beginners study for General next, because it opens large parts of the HF bands and makes worldwide contacts realistic. The same explain-retrieve-verify loop works:

- **Explain** a new topic such as "how a balun reduces common-mode current."
- **Retrieve** by drawing the answer from memory on paper.
- **Verify** the safety-relevant parts against ARRL and the manufacturer's documentation.

If you are studying for Extra, resist the urge to let AI summarize the entire pool. Summaries feel efficient and leave shallow memory. Use AI to explain the questions you keep missing, and use the official pool to confirm you are practicing the real thing.

## Privacy and honesty

Two boundaries keep AI study clean:

- **Do not paste personal data.** No call sign plus home address, no license documents, no photos of paperwork. Study prompts do not need them.
- **Do not use AI to cheat.** The pools are public and the exams are proctored; there is nothing to gain and your reputation as an operator is worth more than a shortcut.

## A weekly study loop that fits a busy life

| Day | 20-minute task |
| --- | --- |
| Monday | AI explains one weak topic; you write a five-line summary from memory |
| Tuesday | Ten short-answer questions, answered out loud |
| Wednesday | Review Monday's summary; fix one error |
| Thursday | Ten new questions from the official pool |
| Friday | Explain a concept to an imaginary new ham in your own words |
| Saturday | One full practice exam, timed |
| Sunday | Rest, or read one page of Part 97 for familiarity |

The point is not to grind. It is to touch the material often, retrieve it honestly, and keep a short list of things to verify. That habit will serve you long after the exam, every time a forum post makes a confident claim about a band plan.
