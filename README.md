# OF/FOR   ·   The living city

OF/FOR is an interactive essay about how a symbol can describe a world and guide action in it. The street is both a record of your walk and a plan for where you might go next.

[Walk with Jo](https://hartswf0.github.io/of-for/). Jo feels proud and sad as her sister leaves. Will a single rating change how she remembers the goodbye? The road closes. Redraw the map or reopen the road. Then read Geertz’s five clauses alongside the lamp example. The same red line becomes the mystic’s line of sight. Each clause has a drawing. At the harbor, the line runs from the pier to the mood scale. Move the dot to give the goodbye one label. The Landing uses that choice. The next day, that choice appears in a chart. Each storefront shows a screenshot from the collection. A line picks out one sign on the phone. Jo describes a possible mood and a reason to act. Jo is a fictional traveler. The screens come from the archived studies and may differ from current products.

Download and extract the repository or clone it. Open **index.html** in a current browser. Everything on the street works offline. External credit links in archived editions need internet access.

Scroll to follow the red line. Choose **Play** to let the walk move at reading speed. Touch the page, turn the wheel, or use a control to take over. Choose **Play** again to continue from there. Playback leaves your answers, your notes and the state of the crossing alone. Tap a phone or its sign to enter the building. Tap the building name inside to return to the street. The arrows move between a street and its room. Reduced motion skips the intervening camera movement.

Use **Index** or **I** to revisit the two models, read the five clauses or jump straight to any of the 18 rooms or 30 phone cases. Use **Map** or **M** to choose a street. Escape closes the plan, index or paper.

## A route to try

1. At the Landing, move the slider. Remember what the log leaves out.
2. At the Lamplighter’s house, apply each of the five clauses to the log. In the Reading room, compare the lamp and the mood log. Read the passage on printed page 17. Each of the eight pages has a selected excerpt, a separate interpretation and space for an optional note. Choose **Pages** to inspect the original.
3. At the Surveyor’s yard, decide who should correct the mismatch. Look at the road on the plan.
4. In the Print shop, choose a number to enlarge one detail. Tap the detail to see its position on the full phone. Follow it through Mirror lane and the Watchtower.
5. At the Market, select the app you want to take into the interview. The Interview room will open on that case. Record the answer before you reveal the hypotheses.
6. Compare rival accounts in the Public square. The Observatory uses a scripted reply to the harbor label. No service receives the entry.
7. In the Assembly hall, try counting the chairs, planning the room and requesting two chairs. In the Clock tower, try the same submission with different receipt times.
8. At the Ferry, fit the plank, cross and lift it again. The line remains. In the Workshop, test the axle. Compare the edits in the Proofing room.
9. Visit the City archive to save a previous edition. At Home, save a text copy of your notes before closing or reloading the city.


## One scene, two accounts

In [the crossing](https://hartswf0.github.io/of-for/#crossing), drag the plank into the gap. You can also tap it or use **Fit the plank**. Cross, then lift it. The red line is still an accurate record of the walk. What would happen if someone used it to find a way home?

In [the Proofing room](https://hartswf0.github.io/of-for/#the-line), move through the same scene by time. The film puts the plank back. The walk remembers what you did. Return to the pier to check the difference. [Home](https://hartswf0.github.io/of-for/#homecoming) returns to the opening image with your label and the story it left out.

## Picture sources

The city, figures, lamp, ferry, crossing, tractor and encounters are Canvas drawings. See [engravings.js](source/engravings.js), [figures.js](source/figures.js), [art.js](source/art.js), [plan.js](source/plan.js) and [street.js](source/street.js). The phone details are crops of archived interface studies. The Geertz scan, quotations, archived screenshots and study diagrams remain documentary material. Individual imagery pictured inside third-party screenshots has no independent authorship record here.

This is a revised collection. The two Studio editions, design notes, Where Do I Stand?, Colere AI and the illustrated critique have replacement plates. The early comparisons are reconstructions. The lecture keeps the historical prompts and replaces the generated picture grids with constructed figures and reading questions. The saved HTML editions use replacement art where the earlier illustrations appeared. Their historical file lists may still name older materials.

[The Line](streetwalk.mp4) replaces the earlier walkthrough and the film in the saved editions. The browser and the MP4 share [the scene and captions](source/film.js). The MP4 uses 486 frames from `theLine(frame / 18)`. The room draws `lineScene(t)` directly and sets the words as live text. [Playback](source/ribbon.js) uses the same scroll position as the reader. No video loads on entry.

## Read the papers

[Open the Apple Health interview at the fourth detail](https://hartswf0.github.io/of-for/#interview-1-4). A direct link takes the form `#interview-CASE-PART`, with cases 1–30 and parts 1–5. Tap the detail to see the full phone. The Interview room opens *Reading the Tap* at the selected passage in large type. Choose **Pages** to inspect the printed sheet.

Open **Index → Papers** to choose any of the 18 reports. [Start with Which Side Changes?](https://hartswf0.github.io/of-for/#report-16-1) Scroll through the whole report. The title at the top switches reports. The index resumes your last position in each paper on this browser when local storage is available. The reader stores the page, position and display settings separately from your notes.

Select the italic title inside a room to read from the relevant page. The first arrow with a vertical bar returns to the start. The other arrows, horizontal swipes and slider move between source pages. Use **A+** to enlarge the type. **Pages** shows the original layout at the corresponding page. Tap a printed page to zoom, drag to pan and tap again to fit. Choose **Read** to return to the reading layout. The download arrow saves the full PDF. **City** or Escape returns to the same spot in the walk.

The reading layout rearranges columns, figures and text for small screens. It includes companion readings for the phone studies. The Geertz essay uses consecutive scans of the original columns. *Colere AI* opens directly in its illustrated slide layout. For exact wording, figures and pagination consult **Pages** or the PDF. Direct links use `#report-VOLUME-PAGE` where both numbers start at 1 in [the source catalog](source/pages.json). The index groups related papers in reading order.

The readings propose hypotheses. A gesture alone cannot establish a person's mood or motive. The opening vignette and the trials are illustrative. Notes stay in memory until you reload or close the site. Use **Save my walk** in the last building to download them.

## Run and edit

- [Watch The Line, a 27-second film drawn in code](streetwalk.mp4).
- The root [index.html](index.html) works from disk and on a static web server. To serve the repository locally, run `python3 -m http.server 8000` in its root and visit `http://localhost:8000/`.
- Edit [the opening](source/approach.html), [the route](source/approach.js), [the lamp, clause illustrations and ferry](source/figures.js), [the five readings](source/build.py), [the street plan](source/plan.js), [the storefronts and story](source/street.js), [the camera](source/camera.js), [the rooms](source/rooms.js) or [the typography and layout](source/look.css). Run `python3 source/build.py` to rebuild the root page.
- Run `python3 source/build.py --single` to generate an optional offline City.html. It embeds the page images and archived editions. Keep the full repository for the downloadable PDFs.
- The [books](books/) directory contains 18 PDFs. Colere AI uses a compressed web copy. Interface Pattern Atlas and Reading the Tap use lossless image compression. The reader uses 272 page reproductions of the current editions.
- [plates](plates/) and [bank](bank/) group the images, 40 previous HTML editions, and the short film for loading on demand. [The bundle index](source/bundles.json) maps each item to its file. Earlier editions may link to external sources or companion materials.

- The opening view includes the first illustrations and phone crops. [Street previews](streets/) supply smaller details on demand. The reader loads full sheets and transcripts separately.
- After a PDF text change, run `python3 source/compose.py` with PyMuPDF installed to rebuild the reading layout. Review the page-specific column and figure boundaries before publishing.
- To regenerate the previews from the archive and plates, install Pillow with WebP support. Run `python3 source/previews.py` for the street, `python3 source/phones.py` for the large phone details, then `python3 source/build.py`. Normal edits to the story or typography only need the last command.

## Why the walk starts with a closed road

The earlier cover asked when a map becomes a blueprint. The first action asked readers to log a feeling. A new reader had to work out what the phone had to do with the map, what the slash meant and why a mood mattered. The full definition lived behind a button in building two. The first test of the map came in building four.

These are design hypotheses. The [Geometry of Bias operators](https://hartswf0.github.io/gob/worldtext-prompt-operator.html) suggest ways to test them.

| Operator | Where a first reading could fail | Change to the walk |
| --- | --- | --- |
| T009 · Axis Inverter | The author knows why the slash matters. The traveler needs a way through. | Start with a route that looks open on paper. |
| T020 · Operational Pragmatist | A map and a blueprint can look identical. Their appearance cannot tell you which job a line does. | Let readers change one side of the mismatch and see what stays fixed. |
| T012 · Paragraph Architect | The opening question waits four buildings for its answer. | Give the two uses together, before the first change of subject. |
| T028 · Rhetorical Translator | A heading about emotion assumes readers know how a symbol could teach a response. | Follow a single practice through all five clauses. Repeat those clauses with Jo’s label. |
| T002 · Epistemological Auditor | A screen can show a gesture. A caption can make a speculative motive look like a recorded fact. | Give two people the same visible gesture and different aims. Ask what evidence could distinguish them. |

The two uses and the five clauses answer different questions. **Of and for** ask which way the influence runs. The **five clauses** ask how symbols, dispositions, a worldview and the experience of factuality can make a response feel uniquely appropriate. Both uses can be present throughout the sentence. The interface examples test an analogy with Geertz’s account of religion. A single tap cannot establish a durable disposition.

### Try a first reading with someone new

1. After the road exercise, ask what changed and what stayed fixed in each version.
2. After the lamp, ask how calm differs from the desire to remain composed.
3. At the ferry, ask how the same label could record a feeling and shape a later memory.
4. Ask what observation or interview answer would weaken that reading.

If the reader remembers the two nouns but cannot say what should change, revisit the drawing. If the reader reports Jo’s motives as measured facts, revisit the wording at the point of inference.
