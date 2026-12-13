# OF/FOR   ·   The living city

OF/FOR is an interactive essay about how a symbol can describe a world and guide action in it. The street is both a record of your walk and a plan for where you might go next.

[Walk with Jo](https://hartswf0.github.io/of-for/). A ferry leaves. Jo logs a feeling. The next day, that choice appears in a chart. Each storefront shows a screenshot from the collection. A line picks out one sign on the phone. Jo describes a possible mood and a reason to act. Jo is a fictional traveler. The screens come from the archived studies and may differ from current products.

Download and extract the repository or clone it. Open **index.html** in a current browser. Everything on the street works offline. External credit links in archived editions need internet access.

Scroll to follow the red line. Tap a phone or its sign to enter the building. Tap the building name inside to return to the street. The arrows move between a street and its room. Reduced motion skips the intervening camera movement.

Use **Index** or **I** to jump straight to any of the 18 rooms or 30 phone cases. Use **Map** or **M** to choose a street. Escape closes the plan, index or paper.

## A route to try

1. At the Landing, move the slider. Remember what the log leaves out.
2. At the Lamplighter’s house, select a mark. In the Reading room, compare two explanations of a gesture.
3. At the Surveyor’s yard, decide who should correct the mismatch. Look at the road on the plan.
4. Choose a number on the phone in the Print shop. Follow it through Mirror lane and the Watchtower.
5. At the Market, choose one of three printed details. The Interview room will open on that case. Record the answer before you reveal the hypotheses.
6. Compare rival accounts in the Public square. The Observatory uses a scripted reply to the harbor label. No service receives the entry.
7. In the Assembly hall, try counting the chairs, planning the room and requesting two chairs. In the Clock tower, try the same submission with different receipt times.
8. At the Ferry, fit the plank, cross and lift it again. The line remains. In the Workshop, test the axle. Compare the edits in the Proofing room.
9. Visit the City archive to save a previous edition. At Home, save a text copy of your notes before closing or reloading the city.


## Read the papers

Select the italic title under an illustration to see its full sheet. Use the outline to locate the working detail. Tap to zoom, drag to pan, and tap again to fit. The page slider, arrow keys, and horizontal swipe turn pages. The selector lists all 18 volumes. The down arrow saves a PDF. Back or Escape returns to the building. The current case follows you across related studies.

The readings propose hypotheses. A gesture alone cannot establish a person's mood or motive. The opening vignette and the trials are illustrative. Notes stay in memory until you reload or close the site. Use **Save my walk** in the last building to download them.

## Run and edit

- [Watch the previous 28-second walkthrough](streetwalk.mp4).
- The root [index.html](index.html) works from disk and on a static web server. To serve the repository locally, run `python3 -m http.server 8000` in its root and visit `http://localhost:8000/`.
- Edit [the street plan](source/plan.js), [the storefronts and story](source/street.js), [the camera](source/camera.js), [the rooms](source/rooms.js) or [the typography and layout](source/look.css). Run `python3 source/build.py` to rebuild the root page.
- Run `python3 source/build.py --single` to generate an optional offline City.html. It embeds the page images and archived editions. Keep the full repository for the downloadable PDFs.
- The [books](books/) directory contains 18 PDFs. Colere AI uses a compressed web copy. Interface Pattern Atlas and Reading the Tap use lossless image compression. The reader uses 272 page reproductions made from the original papers.
- [plates](plates/) and [bank](bank/) group the images, 40 previous HTML editions, and the short film for loading on demand. [The bundle index](source/bundles.json) maps each item to its file. Earlier editions may link to external sources or companion materials.

- The opening view includes the first illustrations and phone crops. [Street previews](streets/) supply smaller details on demand. The reader loads full sheets and transcripts separately.
- To regenerate the previews from the original archive and plates, install Pillow with WebP support. Run `python3 source/previews.py`, then `python3 source/build.py`. Normal edits to the story or typography only need the second command.
