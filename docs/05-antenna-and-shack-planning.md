# 5. Antenna and Shack Planning

An antenna is a piece of metal arranged so that radio energy leaves it efficiently in the direction you want. A shack is the corner where the radio, power, and cables live without becoming a hazard. Both reward a little planning far more than a lot of money.

This chapter gives you the beginner math, the coax and grounding basics, the RF-safety habits, and a shack layout you can build on a desk. It is not an engineering manual. It is enough to keep you legal, safe, and on the air.

> Antenna work involves heights, electricity, weather, and RF energy. Read the [Safety-Minded Checklists](08-safety-checklists.md) before climbing, soldering, or transmitting near people. When in doubt, ask a local club or a licensed electrician.

## Start with the space you have

Before you choose an antenna, answer four questions honestly:

1. **How much space do I have?** A house with a yard, an apartment balcony, and a hotel room are three different problems.
2. **How high can I get the feed point?** Height and clearance matter more than antenna price.
3. **What can I safely support?** A wire in a tree is not the same as a mast you climb.
4. **What is nearby?** Power lines, metal roofing, stucco with wire mesh, and neighbors all change the picture.

The best beginner antenna is usually a simple wire or a well-placed vertical, not a complex beam. Simple antennas are cheap, forgiving, and easy to troubleshoot.

## The two formulas you will actually use

Most beginner antennas are some fraction of a wavelength. Two formulas cover the common cases.

| Antenna | Length in feet | Length in meters |
| --- | --- | --- |
| Half-wave dipole | 468 ÷ frequency in MHz | 143 ÷ frequency in MHz |
| Quarter-wave vertical | 234 ÷ frequency in MHz | 71.3 ÷ frequency in MHz |

For example, a half-wave dipole for 40 meters at 7.15 MHz is about `468 ÷ 7.15 = 65.5 feet`, or roughly 20 meters. A quarter-wave vertical for the 2-meter calling frequency at 146.52 MHz is about `234 ÷ 146.52 = 1.6 feet`, or about 19 inches.

These are starting lengths, not final lengths. Ground, height, wire insulation, and nearby objects all shift the resonance. Cut a little long, install the antenna, measure SWR, and trim in small steps. Never cut to the exact calculated number on the first try.

For reference, a full wavelength is about `300 ÷ frequency in MHz` meters, or `984 ÷ frequency in MHz` feet. That number explains the band nicknames: 2 meters is roughly two meters long at 150 MHz.

## Feedline, SWR, and the honest role of a tuner

Coax carries signal from the radio to the antenna. Every coax has loss, and loss rises with frequency and with length. For a beginner:

- Keep the run as short as practical.
- Use cable rated for your band and power.
- Use quality connectors and weatherproof every outdoor connection.
- Do not coil excess coax into a tight, lossy bundle.

SWR (standing wave ratio) measures how well the antenna matches the radio. A 1:1 match is ideal. Many radios are happy below 2:1, and some will fold back power above that. A high SWR usually means the antenna is not resonant where you think, the connector is bad, or the feedline is damaged.

An antenna tuner can make a mismatched antenna look acceptable to the radio. That is useful, but a tuner does not remove feedline loss, and it cannot fix a broken connector or a wet coax joint. Use a tuner as a tool, not as a way to avoid fixing the antenna.

A **balun** connects a balanced antenna, such as a dipole, to unbalanced coax and can reduce unwanted current on the outside of the feedline. Not every antenna needs one, but when a dipole causes RF in the shack or erratic SWR, a proper choke or balun is often the fix.

## Grounding and lightning, in plain terms

Grounding is where beginners most often get hurt or create noise. Three ideas matter:

1. **Bond everything to one point.** Your radio chassis, power supply, and antenna feedline should connect to a common ground point, which then bonds to your home's electrical service ground. Multiple separate grounds can create loops and dangerous differences in potential.
2. **Use a lightning arrestor on outdoor feedlines.** It gives surge energy a path to ground before it reaches the radio. It is not a guarantee, but it is basic protection.
3. **Disconnect when not in use.** Many experienced operators disconnect coax and power during storms. No arrestor replaces unplugging.

Do not improvise a connection to your electrical panel. Work with a licensed electrician for service-ground bonding, and follow local codes and the National Electrical Code. If you rent, get permission before attaching anything to the building.

## RF safety without fear

Radio-frequency energy heats tissue at high enough levels. The FCC sets exposure limits and expects amateurs to evaluate their stations. The practical rules for a beginner are simple:

- **Distance is your best protection.** Keep antennas away from places people spend time, especially at higher power.
- **Do not touch an antenna while transmitting.** This includes handheld antennas and mobile whips.
- **Start low.** Five watts near your body is a very different situation from 100 watts into a beam.
- **Mind duty cycle.** Long digital transmissions and repeated voice transmissions heat both equipment and the environment more than brief contacts.
- **Check before you increase power.** Use the ARRL's RF exposure resources and the FCC's OET Bulletin 65 guidance for your actual antenna, power, and distance.

If you have a medical device such as a pacemaker, talk to your doctor about RF exposure and follow their guidance. This manual is educational and is not medical advice.

## A shack that fits on a desk

You do not need a dedicated room. You need a surface, power, and a way to keep cables from becoming a trip hazard.

- **Desk:** sturdy, at a comfortable height, with the radio at eye level and the microphone within easy reach.
- **Power:** a quality power supply or the manufacturer's charger, plugged into a surge-protected strip with a breaker. Avoid daisy-chaining cheap strips.
- **Cables:** route them away from walkways, label both ends, and leave a service loop so you can move the radio without yanking connectors.
- **Ventilation:** radios get warm. Do not stack them in a closed cabinet.
- **Fire safety:** a small ABC or electronics-rated extinguisher within reach, and no flammable clutter around the radio.
- **Liquids:** keep drinks off the radio shelf. A spilled cup is a common and expensive accident.
- **Lighting:** a small lamp reduces eye strain and makes connector labels readable.

If you use batteries, follow the manufacturer's charging instructions. Lithium-based packs need the correct charger and should not be charged unattended on a flammable surface. Lead-acid batteries need ventilation and must never be shorted. Battery safety is covered in the [Safety-Minded Checklists](08-safety-checklists.md).

## Apartments, HOAs, and vehicles

**Apartments and HOAs.** Private covenants and leases can restrict antennas even though zoning rules and PRB-1 protect some amateur installations. PRB-1 generally applies to local government zoning, not to private contracts. Read your lease, ask before drilling, and consider indoor wires, balcony antennas, or a magnetic loop. Be honest about the compromise: indoor antennas work, but they are quieter on transmit and noisier on receive.

**Vehicles.** Run power directly to the battery through a properly sized fuse at the battery, not through a cigarette-lighter plug, for anything beyond a low-power handheld. Mount the antenna where it does not block airbags or distract you. Do not operate while driving if it takes your attention off the road. Check RF exposure for passengers, especially in small vehicles.

## A budget ladder

| Stage | Rough cost | What you get |
| --- | --- | --- |
| Stage 0 | $0 | Existing handheld, stock antenna, printed card |
| Stage 1 | $30–$80 | Better handheld antenna, adapters, a log sheet |
| Stage 2 | $100–$250 | Power supply, mobile radio as a base, simple wire antenna |
| Stage 3 | $250–$600 | Better coax, grounding, a second band, a proper desk setup |
| Stage 4 | $600+ | HF radio, tuner, larger antenna, test equipment |

Climb one stage at a time. Each stage should teach you something and solve a real problem you have actually encountered.

## Write down what you build

The antenna that works is the one you can reproduce. Before you build, write the plan in a notebook; after you build, write the measurements. The [antenna notebook](10-antenna-notebook.md) chapter gives you the fields and the one-variable rule, and the [printable antenna worksheet](../printable/antenna-worksheet.html) gives you a page to fill in. A five-minute entry now saves an afternoon of guessing later.

## The planning checklist

Before you buy or build, write down:

- The band and mode you want to use first.
- The space available and any restrictions.
- The antenna type, calculated starting length, and mounting plan.
- The feedline type, length, and connector plan.
- The grounding and lightning plan.
- The RF-exposure distance to people.
- The total budget, including cables and connectors.

If you cannot fill in a line, that is the next thing to research. A written plan turns a vague wish into a weekend project you can finish safely.
