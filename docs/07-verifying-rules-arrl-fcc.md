# 7. Verifying Rules Against ARRL and FCC

The most valuable skill in this manual is not antenna math or microphone technique. It is knowing how to check a claim before you act on it. Ham radio is full of confident statements that are partly true, locally true, or five years out of date. This chapter gives you a source hierarchy and a five-minute check you can run on any claim, including claims from AI.

## The source hierarchy

Not all sources are equal. When two sources disagree, the higher one wins.

1. **The FCC rules, 47 CFR Part 97.** This is law for the US Amateur Radio Service. It is the final word on privileges, identification, prohibited transmissions, power, and technical standards.
2. **Current ARRL band plans and license-privilege charts.** These are authoritative interpretations and operating conventions from the largest US amateur organization. They are not law, but they are the standard reference most operators follow.
3. **Local frequency coordinators and repeater owners.** They set repeater assignments, tones, and local expectations.
4. **A trusted Elmer or club.** Experience is valuable, especially for local practice.
5. **Forums, videos, social posts, and AI answers.** These are leads. Verify anything that affects legality or safety.

A useful sentence to keep in your head: **"That may be true where they live, on the band they use, with the license they hold."** Most bad advice is not a lie. It is a true statement applied outside its context.

## Where to find the primary sources

- The [FCC Amateur Radio Service](https://www.fcc.gov/wireless/bureau-divisions/mobility-division/amateur-radio-service) pages explain licensing and link to the rules and the Universal Licensing System.
- The [eCFR](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-D/part-97) hosts the current text of 47 CFR Part 97, including every subpart and section.
- The [ARRL band plan](http://www.arrl.org/band-plan) and the ARRL license-privilege charts are the standard operating references.
- Your local repeater coordinator publishes frequency assignments and regional notes.

If a link moves, search the agency or organization site directly. The organization and the document name matter more than the exact URL.

Bookmark these once. When a question comes up, go to the source instead of searching for a forum thread.

## The structure of Part 97, in plain terms

You do not need to memorize Part 97, but knowing its shape makes it searchable.

| Subpart | What it covers |
| --- | --- |
| A | General provisions: purpose, definitions, licensing basics |
| B | Station operation standards: control, identification, prohibited transmissions |
| C | Special operations: repeaters, satellites, beacons, auxiliary stations |
| D | Technical standards: frequencies, emission types, power, standards |
| E | Emergency communications |
| F | Volunteer examiners and exam coordination |

The sections beginners reach for most often:

- **97.3** — definitions. Read this before arguing about a word.
- **97.5 and 97.7** — license requirement and control operator.
- **97.101 and 97.103** — general operating standards and licensee responsibility.
- **97.111 and 97.113** — what is authorized and what is prohibited.
- **97.119** — station identification.
- **97.301, 97.305, and 97.313** — frequency segments, emission types, and power.
- **97.13** — RF exposure.

When a rule confuses you, read the definition in 97.3 and then read the exceptions at the end of the section. Most misunderstandings come from skipping one of those two.

## Regulation, convention, and etiquette

Beginners often treat all three as law. They are not the same.

| Kind | Example | Consequence of ignoring it |
| --- | --- | --- |
| Regulation | Identify at least every 10 minutes and at the end of a communication | Possible enforcement action |
| Convention | Use 146.520 MHz FM as the national 2-meter simplex calling frequency | Annoyance, interference, a reputation for poor operating |
| Etiquette | Move off the calling frequency once you make contact | Social friction, not a legal problem |

Knowing which bucket a statement belongs in tells you how carefully to verify it and how seriously to treat a violation.

## How to read a forum thread

A forum thread is a conversation, not a citation. Before you act on a post, triage it with six questions.

| Question | Why it matters |
| --- | --- |
| When was it posted? | Rules, radios, and band plans change. A 2018 answer may be stale. |
| Where is the poster? | Band plans and repeater coordination are regional; a European answer may not apply in the US. |
| What license class, band, and mode? | A General-class HF answer may not apply to a Technician on 2 meters. |
| Is it regulation, convention, or etiquette? | Only the first is law. The second is local practice. The third is manners. |
| Does the poster cite a source? | A link to Part 97 or the ARRL chart is checkable. "Trust me" is not. |
| Is there consensus, and does it match the authority? | Ten people can repeat the same wrong answer. Check the source. |

Then write a short claim card before you act:

```text
Claim:
Where I saw it:
Date / region / license class / band / mode:
Claim type (regulation / convention / etiquette):
Official source checked:
What I will do:
```

If the claim could affect safety or legality and you cannot verify it, do not act on it. Ask a club, check the official source, or wait. The five-minute check below turns the card into a decision.

## Five-minute verification check

When you hear or read a claim, run this:

1. **Restate the claim as a specific question.** "Can a Technician transmit FM voice on 146.520 MHz at 50 watts?" is checkable. "Can I use 2 meters?" is not.
2. **Identify the claim type.** Is it about privileges, a band plan, equipment, safety, or etiquette?
3. **Go to the highest source for that type.** Privileges and prohibited acts go to Part 97. Band plans go to ARRL and local coordinators. Safety goes to the FCC, ARRL, and the manufacturer.
4. **Read the definition and the exceptions.** Check 97.3 and the end of the relevant section.
5. **Check the date and the region.** A 2019 post may not reflect current rules. A European band plan does not apply in the US.
6. **Write down what you found.** A short note with the section number and date is enough. Future you will thank present you.

If you cannot resolve it in five minutes, do not transmit on the uncertain point. Ask a club, call the repeater owner, or wait until you can check.

## Worked examples

| Claim | Where to check | Verdict |
| --- | --- | --- |
| "You must identify every 10 minutes and at the end of a contact." | 97.119 | Mostly right: identify at the end and at least every 10 minutes during a communication. |
| "You can encrypt your 2-meter conversations for privacy." | 97.113 | Generally wrong: messages must not be encoded to obscure their meaning, with narrow exceptions. |
| "146.520 MHz is the national 2-meter simplex calling frequency." | ARRL band plan | True as a convention, not as an FCC rule. |
| "A Technician can run 1500 watts on 2 meters." | 97.313 and RF exposure | The general PEP limit is 1500 W, but equipment, exposure, and good practice usually make far less the right answer. |
| "You need a special repeater license to use a repeater." | 97.5, 97.205 | Wrong: your amateur license authorizes you; the repeater owner may set access rules. |
| "I can run my business over the repeater if I keep it short." | 97.113 | Generally wrong: business communications are prohibited with limited exceptions. |

These verdicts are summaries for learning. Read the actual sections before relying on them, because the exceptions matter.

## Verifying AI answers

AI is useful for finding the right question and explaining the concept. It is not a citation you can trust by default. Use this pattern:

```text
You gave me a rule claim. For each part, tell me the exact Part 97 section
you believe applies, quote the key sentence if you can, and mark anything
you are unsure about as "uncertain." Do not invent a section number. If you
cannot support the claim, say so.
```

Then open the eCFR and check the section yourself. If AI cites 97.119, read 97.119. If the section does not say what AI claimed, treat the answer as unverified. This is not paranoia; it is the same skepticism you would apply to a forum post, applied consistently.

Two more AI habits help:

- **Ask for the counterargument.** "What is the strongest reason this claim might be wrong?" surfaces exceptions.
- **Ask for the source type.** "Is this a regulation, a band-plan convention, or etiquette?" prevents the most common category error.

## A note on local law and private rules

FCC rules are federal, but they are not the only rules that apply. Local zoning, building codes, homeowners association covenants, lease terms, and repeater owner policies can all restrict what you do, even where the FCC would allow it. PRB-1 protects some amateur antennas from local zoning, but it does not override private contracts. Check locally before you drill, climb, or install.

## Make verification a habit, not a project

You will not verify everything. You do not need to. Verify the things that could hurt someone, cost you your license, or cause interference. For everything else, listen, ask, and stay curious. The operators you admire are not the ones who know everything. They are the ones who know how to find out.
