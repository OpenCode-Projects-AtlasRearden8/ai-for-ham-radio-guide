# 10. Your Antenna Notebook

An antenna is a physical experiment. You change a length, a height, or a connector, and the radio tells you what happened. If you do not write it down, you will repeat the experiment next month and call it a mystery. A notebook turns scattered antenna notes into a record you can trust.

This chapter is about the habit, not the hardware. It pairs with [Antenna and Shack Planning](05-antenna-and-shack-planning.md) and the [printable antenna worksheet](../printable/antenna-worksheet.html).

## Why antenna notes matter

- **Memory fades faster than you think.** "I think I trimmed it twice" is not a measurement.
- **One variable at a time is only possible if you record the variables.** A note sheet keeps you honest.
- **Patterns appear.** After a few entries you can see that your 2-meter antenna works better in the morning, or that the SWR rises after rain.
- **Help gets better.** When you ask a club or a forum for advice, a clear note turns "it doesn't work" into a question someone can actually answer.
- **You stop buying the same solution twice.** The note tells you which choke, mount, or length you already tried.

## What to record

You do not need every number. You need the numbers that let you reproduce the result.

| Field | Why it matters |
| --- | --- |
| Date | Antennas change with weather, seasons, and nearby construction. |
| Band and design frequency | The same antenna behaves differently across a band. |
| Antenna type | Dipole, vertical, Yagi, loop, or something improvised. |
| Calculated length | The starting number from the formula. |
| Actual cut length | What you really built, including any trimming. |
| Feed point height | Height changes the radiation angle and the match. |
| Orientation | Horizontal, vertical, sloping, or bent around an obstacle. |
| Feedline type and length | Coax model, length, and connector type affect loss and SWR. |
| Balun or choke | Whether you used one, and where. |
| Mounting and surroundings | Metal roof, tree, mast, balcony, or indoor wall. |
| SWR sweep | SWR at several frequencies, not just one. |
| Radio and power | Different radios report SWR differently and fold back at different points. |
| Results | Contacts, distance, noise level, and anything that worked or failed. |
| Changes | What you changed, when, and what happened next. |

## A paper system that works

One page per antenna is enough. Print the [antenna worksheet](../printable/antenna-worksheet.html), fill in the design section before you build, and add a new SWR sweep after every change. Write in pencil so you can correct mistakes without starting over. Keep the pages with your contact log, because the two records explain each other.

A simple page header makes the stack searchable:

```text
2026-11-20  2m dipole  #1  attic  design 146.5 MHz
```

That one line tells you the date, the antenna, the location, and the design frequency. Add a short note in the margin when you retire an antenna, and keep the page anyway. Old notes are how you avoid repeating old mistakes.

## A digital system that survives

A plain text or Markdown file is a perfectly good digital notebook. So is a spreadsheet. The important part is that you can export it and read it without a specific app.

- Use one file per antenna, such as `antenna-2m-dipole.md`.
- Put the newest entry at the top or the bottom, but pick one and stay consistent.
- Include the same fields as the paper sheet.
- Add a dated photo of the installation if you can. A photo answers questions that words miss.
- Back up the folder the same way you back up your log.

Avoid keeping the only copy in a phone notes app you never export. A note you cannot find is not a record.

## The one-variable rule

Change one thing, measure it, write it down. If you change the length, the height, and the feedline at the same time, you learn nothing about which change helped. This is the same discipline that makes troubleshooting work: isolate, test, record, repeat.

If you are in a hurry, change nothing and just measure. A baseline is a useful entry too.

## Worked example: trimming a 2-meter dipole

Suppose you build a dipole for the 2-meter calling frequency. The formula gives about 38.3 inches total, so you cut it a little long at 40 inches and trim from there. Your numbers will differ, because height, wire, and surroundings all matter. The point is the shape of the record, not the exact values.

| Step | Total length | SWR at 144.0 | SWR at 146.0 | SWR at 146.5 | SWR at 148.0 | Note |
| --- | --- | --- | --- | --- | --- | --- |
| Start | 40.0 in | 2.8 | 2.1 | 1.9 | 2.6 | Cut long on purpose |
| Trim 1 | 39.0 in | 2.4 | 1.6 | 1.4 | 2.1 | Best match moving up |
| Trim 2 | 38.4 in | 2.1 | 1.3 | 1.2 | 1.8 | Good across local repeaters |
| Stop | 38.4 in | 2.1 | 1.3 | 1.2 | 1.8 | No further change needed |

The table is illustrative. What matters is that each row records a single change, the measurement, and the decision. If you later move the antenna to the attic, you have a baseline to compare against.

## When something changes

Antennas are not static. When performance shifts, check the notebook before you buy anything.

- **SWR rises after rain or snow.** Suspect water in a connector or a changed ground path.
- **SWR changes after a new roof or siding.** Metal nearby changes the environment.
- **Signals get weaker after a new coax run.** Check loss, connectors, and length.
- **A different radio reports a different SWR.** Meter calibration and fold-back behavior vary.
- **Noise appears on one band.** A new appliance, solar installation, or charger may be the cause.

Write the change and the date, then re-measure. A note that says "SWR up after storm, connector wet, dried and resealed" is worth more than a new antenna.

## Sharing notes without oversharing

When you ask for help, include the useful facts: band, antenna type, dimensions, height, feedline, SWR sweep, radio and power, and what changed. That is enough for an experienced operator to help.

Do not post your home address or an exact operating location. A grid square is usually enough. When someone gives you advice, run it through the check in [Verifying Rules Against ARRL and FCC](07-verifying-rules-arrl-fcc.md) before you trust it, especially if it touches safety or legality.

## The five-minute habit

After every antenna session, write five things:

1. The date.
2. What you changed.
3. What you measured.
4. What happened.
5. The next thing to try.

That is the whole system. Five minutes now saves an afternoon of guessing later. And when someone asks how you got your station working, you will have the answer in writing.

## Safety first

An antenna notebook is not a substitute for the [Safety-Minded Checklists](08-safety-checklists.md). Note the weather, the ladder, the power lines, and the people nearby before you start. If a measurement requires climbing, follow the climbing rules and do not work alone. A note is not worth an injury.
