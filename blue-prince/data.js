/* Blue Prince casebook: hand-written content.
   Everything here comes from ju's archive "Mount Holly Investigation, Days 01-32" (the six notes, the
   four CSV trackers and the 166 photos). Nothing comes from walkthroughs. Layout grids were read off
   ju's own blueprint screenshots; "Seen in your photos" entries are things noticed while reading those
   screenshots for this page, and are labelled as such.
   Grid: columns A-E west to east, ranks 1-9 south to north, Entrance Hall at C1, Antechamber at C9. */
window.BP = (() => {
  // ---- room colours, as the game shows them on the blueprint ----------------------------------
  const COLOR = {
    blue: ["Antechamber", "Parlor", "Observatory", "Security", "Nook", "Entrance Hall", "Den", "Storeroom", "Closet", "Utility Closet", "Coat Check", "Drawing Room", "Spare Room", "Library", "Billiard Room", "Office", "Dining Room", "Pool", "Laboratory", "Locker Room", "Mail Room", "Freezer", "Music Room", "Conference Room", "Workshop", "Boiler Room", "Pump Room", "Wine Cellar", "Garage", "Walk-in Closet", "Aquarium", "Drafting Studio", "Vault", "Rumpus Room", "Foundation", "Sauna", "Break Room", "Classroom", "Pantry", "Chamber of Mirrors"],
    orange: ["Corridor", "Hallway", "Passageway", "West Wing Hall", "East Wing Hall", "Secret Passage", "Great Hall", "Foyer"],
    purple: ["Bedroom", "Guest Bedroom", "Spare Bedroom", "Nursery", "Boudoir", "Bunk Room"],
    green: ["Courtyard", "Greenhouse", "Veranda", "Secret Garden", "Cloister", "Patio", "Terrace"],
    red: ["Chapel", "Gymnasium", "Darkroom", "Furnace", "Weight Room", "Lavatory", "Archives", "Maid's Chamber"],
    yellow: ["Kitchen", "Commissary", "Locksmith", "Gift Shop", "Casino"]
  };
  const roomColor = {};
  for (const [c, list] of Object.entries(COLOR)) for (const r of list) roomColor[r] = c;

  // ---- end-of-day layouts, read off the screenshots -----------------------------------------
  // r: rank strings from rank 1 (south) up to rank 9, five cells each (A..E), "" = empty.
  const L = (id, photo, day, label, ranks, extra = {}) => ({ id, photo, day, label, ranks, ...extra });
  const layouts = [
    L("d01", "P001", "1", "Day 1", [["", "Nook", "Entrance Hall", "Bedroom", ""], ["", "Corridor", "Security", "Guest Bedroom", ""], ["", "Parlor", "Observatory", "", ""]],
      { note: "First run. Only the lower ranks are in the photo." }),
    L("d02", "P002", "2", "Day 2", [["", "Security", "Entrance Hall", "Pantry", ""], ["West Wing Hall", "Commissary", "Corridor", "Hallway", "Utility Closet"], ["Spare Room", "", "Parlor", "Nook", ""], ["Gymnasium", "", "", "Bedroom", "Chapel"], ["Secret Passage", "", "", "Kitchen", "Den"], ["Maid's Chamber", "", "", "", "Storeroom"]]),
    L("d03", "P003", "3", "Day 3", [["", "Storeroom", "Entrance Hall", "Coat Check", "Guest Bedroom"], ["", "Parlor", "Den", "Spare Room", "Chapel"], ["", "", "Hallway", "Closet", "Corridor"], ["", "", "Kitchen", "Courtyard", "Drawing Room"], ["", "", "", "Observatory", "Nook"]]),
    L("d04", "P007", "4", "Day 4", [["", "Utility Closet", "Entrance Hall", "Security", ""], ["Closet", "Guest Bedroom", "Den", "Corridor", ""], ["West Wing Hall", "Drawing Room", "Spare Room", "Pantry", "Kitchen"], ["Garage", "Bedroom", "Parlor", "Chapel", "Boudoir"], ["", "", "", "Storeroom", ""]],
      { outer: "Toolshed", inv: "Metal Detector, Sleeping Mask, Coin Purse, Sledge Hammer, Watering Can", perm: "West Gate Path", stars: 2 }),
    L("d05", "P022", "5", "Day 5", [["Kitchen", "Courtyard", "Entrance Hall", "Pool", "Laboratory"], ["Guest Bedroom", "Closet", "Storeroom", "Spare Room", "Locker Room"], ["", "", "", "Bedroom", "Nook"], ["", "", "", "Security", "Den"], ["", "", "Nursery", "Drawing Room", "Mail Room"], ["", "", "", "Passageway", ""], ["", "", "", "Corridor", ""], ["", "", "", "Hallway", ""]],
      { outer: "Hovel", note: "Reached rank 8 (Hallway D8), one step from the Antechamber row." }),
    L("d06", "P029", "6", "Day 6", [["", "Nook", "Entrance Hall", "Parlor", ""], ["", "Spare Room", "Corridor", "Den", "Mail Room"], ["", "Lavatory", "Closet", "", ""]],
      { outer: "Shrine", inv: "Lock Pick, Magnifying Glass", stats: "keys 4 · gems 5 · coins 0 · dice 1", perm: "West Gate Path", stars: 2 }),
    L("d07", "P037", "7", "Day 7", [["Library", "Dining Room", "Entrance Hall", "Parlor", ""], ["Commissary", "Boudoir", "Storeroom", "Spare Room", ""], ["", "Billiard Room", "Chapel", "Hallway", "Nook"], ["Lavatory", "Darkroom", "Pantry", "", "Rumpus Room"], ["", "", "", "", "Corridor"], ["", "", "Office", "Den", "Bedroom"]],
      { outer: "Trading Post", inv: "Salt, Keycard, Car Keys, Magnifying Glass (P038)", stats: "steps 25 · keys 1 · gems 2 · coins 11", allowance: 2, stars: 2, perm: "West Gate Path" }),
    L("d08", "P051", "8", "Day 8", [["Storeroom", "Parlor", "Entrance Hall", "Hallway", "Guest Bedroom"], ["Security", "Chapel", "Archives", "Den", "Nook"], ["West Wing Hall", "Aquarium", "Passageway", "Observatory", "Spare Room"], ["Darkroom", "Furnace", "Weight Room", "Bedroom", "Pantry"], ["Dining Room", "", "Utility Closet", "", ""], ["Corridor", "", "", "", ""], ["Gymnasium", "", "", "", ""]],
      { outer: "Shrine" }),
    L("d09", "P065", "9", "Day 9", [["", "Billiard Room", "Entrance Hall", "Bunk Room", ""], ["Nook", "Dining Room", "Den", "Spare Room", "Guest Bedroom"], ["Bedroom", "Hallway", "Parlor", "Freezer", "Pantry"], ["", "", "Observatory", "Rumpus Room", "Gymnasium"], ["", "", "", "Closet", "Corridor"], ["", "", "Darkroom", "Archives", "Drawing Room"], ["", "", "Chamber of Mirrors", "Utility Closet", "Greenhouse"]],
      { outer: "Trading Post", note: "Results screen P066: Ordinary Villa, 25 rooms, rank 7, 75 steps, 6 items, 4 new rooms." }),
    L("d10", "P067", "10", "Day 10", [["Nursery", "Closet", "Entrance Hall", "Hallway", "Storeroom"], ["West Wing Hall", "Den", "Nook", "Locksmith", ""], ["Pantry", "Bedroom", "", "", ""], ["Garage", "Courtyard", "", "", ""], ["", "Spare Room", "", "", ""], ["", "Corridor", "Observatory", "Guest Bedroom", ""], ["", "Parlor", "Dining Room", "Great Hall", ""], ["", "", "Weight Room", "Aquarium", "Commissary"]],
      { outer: "Toolshed", note: "Reached rank 8 under the Antechamber (Weight Room C8)." }),
    L("d11", "P078", "11", "Day 11", [["", "Bedroom", "Entrance Hall", "Pantry", "Storeroom"], ["Wine Cellar", "Library", "Hallway", "Den", "Courtyard"], ["Spare Room", "", "Commissary", "Corridor", "Security"], ["Chapel", "Weight Room", "Boiler Room", "Passageway", "Darkroom"], ["Parlor", "Guest Bedroom", "", "Archives", "Gymnasium"], ["", "", "", "Furnace", "Maid's Chamber"]],
      { outer: "Hovel" }),
    L("d12", "P081", "12", "Day 12", [["", "Coat Check", "Entrance Hall", "Spare Room", "Parlor"], ["", "", "Corridor", "Closet", "Security"], ["", "Storeroom", "Hallway", "Utility Closet", "Darkroom"], ["", "Bedroom", "Courtyard", "Gymnasium", "Nook"], ["Garage", "Den", "Conference Room", "Library", ""], ["Billiard Room", "Passageway", "Great Hall", "", ""], ["Pantry", "Chapel", "", "", ""], ["Dining Room", "", "", "", ""], ["Commissary", "Guest Bedroom", "Antechamber", "", ""]],
      { outer: "Trading Post", perm: "West Gate Path, Apple Orchard", inv: "Coupon Book, a card (cut off)", note: "Reached rank 9 beside the Antechamber (Guest Bedroom B9)." }),
    L("d13", "P085", "13", "Day 13", [["Closet", "Corridor", "Entrance Hall", "Hallway", "Storeroom"], ["Observatory", "Coat Check", "Parlor", "Security", "Darkroom"], ["Den", "Drawing Room", "Chapel", "Bedroom", "Secret Passage"], ["Billiard Room", "Dining Room", "Nook", "Spare Room", "East Wing Hall"], ["Garage", "Boudoir", "Gymnasium", "Pantry", "Commissary"], ["", "", "Bunk Room", "Workshop", ""], ["", "", "", "Library", "Freezer"]],
      { outer: "Toolshed" }),
    L("d14", "P086", "14", "Day 14", [["Closet", "Hallway", "Entrance Hall", "Library", ""], ["Kitchen", "Den", "Observatory", "Music Room", ""], ["Nook", "Storeroom", "Spare Room", "", ""], ["", "Parlor", "Drawing Room", "", ""], ["", "Bedroom", "Courtyard", "", ""], ["Wine Cellar", "Dining Room", "Chapel", "", ""]],
      { outer: "Trading Post", perm: "West Gate Path", note: "Music Room drafted low (D2)." }),
    L("d15a", "P088", "15–16", "Days 15–16 (east run)", [["", "Parlor", "Entrance Hall", "Hallway", "Pantry"], ["", "Storeroom", "Corridor", "Den", "Security"], ["", "", "Utility Closet", "Guest Bedroom", "Darkroom"], ["", "", "", "Drawing Room", "Observatory"], ["", "", "", "Courtyard", "Nook"], ["", "", "", "Bedroom", "Spare Room"], ["", "", "", "Pool", "Billiard Room"], ["", "", "Library", "Dining Room", ""], ["", "", "Antechamber", "Conference Room", "Commissary"]],
      { outer: "Root Cellar", note: "Reached rank 9 on the east side (Conference Room D9, Commissary E9). Root Cellar: rooms more likely to contain dig spots today." }),
    L("d15b", "P089", "15–16", "Days 15–16 (Corridor)", [["Pantry", "Den", "Entrance Hall", "Nook", ""], ["West Wing Hall", "Great Hall", "Spare Room", "Observatory", "Storeroom"], ["Closet", "Billiard Room", "Passageway", "Chapel", ""], ["", "Archives", "Hallway", "Darkroom", ""], ["", "", "", "Security", "Bedroom"], ["", "", "", "", "Corridor"], ["", "", "", "", "Parlor"]],
      { outer: "Toolshed", inv: "Watering Can, Metal Detector", perm: "West Gate Path, Apple Orchard", note: "Left edge of the photo is cut; the west column is read from partial labels." }),
    L("d17", "P090", "17", "Day 17", [["Walk-in Closet", "Bedroom", "Entrance Hall", "Nook", ""], ["Chapel", "Spare Room", "Closet", "Corridor", ""], ["Parlor", "Den", "Dining Room", "Hallway", "Storeroom"], ["", "", "Gymnasium", "Billiard Room", "Security"], ["", "", "Commissary", "Drawing Room", "Pantry"], ["", "", "", "Library", "Observatory"], ["", "", "", "Coat Check", "East Wing Hall"], ["", "", "", "Bunk Room", "Boudoir"]],
      { outer: "Shrine", inv: "Metal Detector, Coin Purse, Compass (P091)", stats: "steps 35 · keys 1 · gems 0 · coins 1 · Blessing of the General (3)", allowance: 2, stars: 10, perm: "West Gate Path, Apple Orchard" }),
    L("d18a", "P092", "18–20", "Days 18–20 (west)", [["Coat Check", "Den", "Entrance Hall", "Hallway", "Nook"], ["West Wing Hall", "Security", "Parlor", "Pool", "Walk-in Closet"], ["Pantry", "Bedroom", "Corridor", "Closet", ""], ["West Wing Hall", "Secret Passage", "Courtyard", "", ""], ["Storeroom", "Library", "Chapel", "", ""], ["Darkroom", "Foundation", "Great Hall", "Locker Room", "Pump Room"], ["Commissary", "Spare Room", "Maid's Chamber", "Archives", "Billiard Room"]],
      { note: "First layout in the archive with the Foundation, at B6. Two West Wing Halls (A2 and A4)." }),
    L("d18b", "P094", "18–20", "Days 18–20 (west column)", [["Locksmith", "Nook", "Entrance Hall", "Parlor", ""], ["Den", "Hallway", "Spare Room", "Closet", ""], ["Corridor", "Chapel", "Boudoir", "", ""], ["Bedroom", "Dining Room", "", "", ""], ["Darkroom", "Archives", "", "", ""], ["West Wing Hall", "Foundation", "", "", ""], ["Storeroom", "Security", "", "", ""], ["", "Commissary", "", "", ""]],
      { outer: "Shelter", note: "Shelter: protects you from the negative effects of the next red rooms drafted." }),
    L("d20a", "P104", "20–24", "Days 20–24 (east)", [["", "Nook", "Entrance Hall", "Billiard Room", "Storeroom"], ["Terrace", "Security", "Closet", "Bedroom", "Den"], ["", "", "Pantry", "Hallway", "Drawing Room"], ["", "", "Parlor", "Pool", "Spare Bedroom"], ["", "", "Bunk Room", "Chapel", "Patio"], ["", "Foundation", "Locksmith", "Office", "Kitchen"], ["", "", "Cloister", "Music Room", ""], ["", "Sauna", "Dining Room", "Pump Room", ""]],
      { note: "Music Room at D7. Cloister C7. Pump Room D8." }),
    L("d20b", "P105", "20–24", "Days 20–24 (low rank)", [["Parlor", "Den", "Entrance Hall", "Nook", ""], ["West Wing Hall", "Courtyard", "Corridor", "Secret Passage", "Patio"], ["Storeroom", "", "", "Hallway", "Bedroom"], ["", "", "", "Chapel", "Closet"], ["", "", "Guest Bedroom", "Commissary", ""], ["", "Foundation", "", "", ""]],
      { outer: "Toolshed", note: "A red envelope icon shows on the blueprint screen from this photo on." }),
    L("d20c", "P107", "20–25", "Days 20–25 (left wing)", [["Bedroom", "Den", "Entrance Hall", "Hallway", "Parlor"], ["Spare Bedroom", "Passageway", "Secret Passage", "Courtyard", "Kitchen"], ["Chapel", "Nook", "", "Guest Bedroom", "Pump Room"], ["Garage", "Drawing Room", "Rumpus Room", "Pantry", "Locker Room"], ["", "Closet", "Security", "Pool", "Laboratory"], ["", "Foundation", "Locksmith", "", ""]],
      { outer: "Hovel" }),
    L("d20d", "P108", "20–25", "Days 20–25 (low rank)", [["Parlor", "Hallway", "Entrance Hall", "Den", "Pantry"], ["Spare Bedroom", "Corridor", "Courtyard", "Storeroom", "Drawing Room"], ["Closet", "Gymnasium", "Kitchen", "Walk-in Closet", "Dining Room"], ["Garage", "Chapel", "", "Boudoir", "Nook"], ["", "Locksmith", "", "", ""], ["", "Foundation", "", "", ""]],
      { outer: "Trading Post" }),
    L("d25a", "P111", "25–27", "Days 25–27 (upper ranks)", [["Parlor", "Pantry", "Entrance Hall", "Hallway", "Library"], ["West Wing Hall", "Den", "Drawing Room", "Storeroom", "Workshop"], ["Observatory", "Corridor", "Courtyard", "Nook", "Security"], ["Chapel", "", "Closet", "Locksmith", "Boiler Room"], ["Spare Bedroom", "", "", "Commissary", "Darkroom"], ["Dining Room", "Foundation", "", "Cloister", "Laboratory"], ["Garage", "Weight Room", "Kitchen", "Secret Passage", ""], ["", "Drafting Studio", "Aquarium", "Passageway", "Music Room"], ["", "Bedroom", "Antechamber", "Foyer", "Boudoir"]],
      { outer: "Toolshed", note: "Full rank 9 around the Antechamber (Bedroom B9, Foyer D9, Boudoir E9). Music Room E8." }),
    L("d25b", "P112", "25–27", "Days 25–27 (right wing)", [["Closet", "Hallway", "Entrance Hall", "Storeroom", ""], ["Library", "Parlor", "Nook", "Chapel", ""], ["Vault", "Den", "Spare Bedroom", "Courtyard", ""], ["", "", "Bedroom", "Pantry", ""], ["", "", "Dining Room", "Office", ""], ["", "Foundation", "", "Corridor", ""], ["", "", "", "Cloister", "Terrace"]],
      { note: "A Vault was drafted at A3 (it shows +40 coins)." }),
    L("d25c", "P113", "25–27", "Days 25–27 (Workshop)", [["", "Pantry", "Entrance Hall", "Conference Room", "Bedroom"], ["", "Nook", "Storeroom", "Chapel", ""], ["", "Hallway", "Corridor", "Den", "Patio"], ["", "Gymnasium", "Workshop", "Spare Bedroom", "Parlor"], ["", "Coat Check", "", "", ""], ["", "Foundation", "", "", ""]]),
    L("d27", "P114", "27", "Day 27", [["Nook", "Corridor", "Entrance Hall", "Lavatory", ""], ["Den", "Chapel", "Guest Bedroom", "", ""], ["Courtyard", "Observatory", "Storeroom", "", ""], ["Gymnasium", "Kitchen", "Boiler Room", "Nursery", ""], ["Commissary", "Office", "Passageway", "Darkroom", ""], ["Conference Room?", "Foundation", "", "", ""]],
      { outer: "Shelter", inv: "Metal Detector, Broken Lever, Keycard", stats: "steps 45 · keys 9 · gems 7 · coins 39", allowance: 2, stars: 12, perm: "West Gate Path, Apple Orchard", note: "West column is cut off in the photo: A6 reads '…ence …m' (likely Conference Room) and A7 is unreadable." }),
    L("d29", "P119", "29", "Day 29: Room 46", [["Office", "Hallway", "Entrance Hall", "Pool", "Pump Room"], ["Den", "Locksmith", "", "", "Security"], ["Pantry", "Bedroom", "", "", "Boiler Room"], ["", "Corridor", "", "", ""], ["Billiard Room", "Spare Bedroom", "", "", ""], ["Dining Room", "Foundation", "", "", ""], ["Secret Garden", "Drawing Room", "", "", ""], ["Veranda", "", "", "", ""], ["Library", "Workshop", "Antechamber", "", ""]],
      { note: "The winning run. Results P120: Mt. Holly, Your New Home, West Wing Favored, 22 rooms, rank 10, 101 steps, 3 items, 2 new rooms.", win: true }),
    L("d31", "P139", "31", "Day 31", [["Locksmith", "Den", "Entrance Hall", "Drawing Room", "Casino"], ["Closet", "Parlor", "Great Hall", "Pool", "Courtyard"], ["Chapel", "Spare Bedroom", "Security", "Hallway", "Pantry"], ["Bedroom", "Secret Passage", "Gift Shop", "Locker Room", "Break Room"], ["", "", "", "Observatory", "Commissary"], ["", "Foundation", "", "Gymnasium", "Library"]],
      { note: "Latest layout in the archive. Gift Shop C4, Casino E1, Break Room E4." })
  ];

  // ---- places that are not on the 5x9 grid -----------------------------------------------------
  const places = ["Room 46", "Sanctum", "Underground", "Reservoir", "Rotating Gear", "Tomb", "Clock Tower", "Mine Cart", "Fountain", "Apple Orchard", "Schoolhouse", "Classroom", "Toolshed", "Hovel", "Shrine", "Shelter", "Trading Post", "Root Cellar", "West Gate Path", "Estate grounds"];

  // ---- casebook ------------------------------------------------------------------------------
  // status: solved | active | open | theory | record | check
  // cat: Progress, Puzzle, Navigation, Code, Lore, People, Vision, Mechanic, Seen in photos
  const E = (id, title, status, cat, days, rooms, photos, body, extra = {}) => ({ id, title, status, cat, days, rooms, photos, body, ...extra });
  const entries = [
    // ===== Progress / checkpoint
    E("room46", "Room 46 reached", "solved", "Progress", [29], ["Room 46", "Antechamber", "Secret Garden", "Boiler Room", "Pump Room", "Security", "Pool", "Reservoir", "Rotating Gear"], ["P119", "P120", "P121", "P122", "P123"],
      `<p>Day 29. The Secret Garden Key finally opened a locked side door; you drafted the Secret Garden on the west side and opened the <b>west</b> Antechamber door, got the <b>Basement Key</b> inside.</p>
       <p>Boiler Room and Pump Room drafted via Security / Pool; reserve tank powered; Reservoir lowered to <b>13 (dock level)</b>; crossed by boat; navigated the Rotating Gear, pulled the <b>North Lever</b>, reached Room 46.</p>
       <p>Results: <i>MT. HOLLY, YOUR NEW HOME</i>, West Wing Favored, 22 total rooms, rank 10, 101 steps, 3 items, 2 new rooms.</p>
       <p>Credits: the Red Prince growing up, his mother sharing her world, the prince discovering something new, the player entering the room, favourite colour now blue, a blue crown. Credits are not the end of the investigation.</p>`),
    E("route46", "Day 29 route to Room 46 (directions)", "solved", "Navigation", [29], ["Room 46", "Antechamber", "Secret Garden", "Foundation", "Fountain", "Boiler Room", "Pump Room", "Reservoir", "Rotating Gear"], ["P119", "P126"],
      `<ol><li>Use the Secret Garden Key on the locked side door; draft the Secret Garden on the west side (it sat at A7 in the winning layout, with the Veranda A8 and Library A9 above it).</li>
       <li>Open the west Antechamber door; take the Basement Key.</li>
       <li>Unlock the Foundation elevator basement door and the drained Fountain entrance with the Basement Key (these unlocks persist).</li>
       <li>Draft the Boiler Room and Pump Room (via Security / Pool; they sat at E3 and E1, Pool D1, Security E2). Power the reserve tank.</li>
       <li>Lower the Reservoir to 13, dock level. Cross by boat from the south dock to the north dock.</li>
       <li>Through the Rotating Gear, pull the North Lever (map point 9), up to the Antechamber's north side, into Room 46.</li></ol>`),
    E("antedoors", "Antechamber: the four doors", "active", "Navigation", [7, 29, 30, 31], ["Antechamber", "Secret Garden", "Great Hall", "Greenhouse", "Locker Room", "Underground"], ["P031", "P033"],
      `<table><thead><tr><th>Door</th><th>How</th><th>Status</th></tr></thead><tbody>
       <tr><td>West</td><td>Secret Garden, reached with the Secret Garden Key on a locked side door</td><td>Confirmed Day 29</td></tr>
       <tr><td>East</td><td>Great Hall / Hall of Doors lever</td><td>Confirmed Day 30</td></tr>
       <tr><td>South</td><td>Greenhouse lever is broken; Broken Lever item from the Locker Room</td><td>Clue P033, item Day 31; repair not confirmed</td></tr>
       <tr><td>North</td><td>Underground North Lever</td><td>Confirmed Day 29</td></tr></tbody></table>
       <p>Antechamber doors reset each day. Basement Key unlocks persist.</p>`),
    E("sanctumkeys", "Eight Sanctum Keys: 3 of 8", "active", "Puzzle", [30, 31, 32], ["Sanctum", "Room 46", "Clock Tower", "Music Room", "Vault", "Reservoir"], ["P131", "P132", "P133", "P134"],
      `<p><b>3 keys obtained (I, III, VII), 2 doors explicitly opened (I and VII), no sigil confirmed solved.</b> Full riddle and per-key status are on the Puzzles tab.</p>`, { link: "#puzzles/keys" }),
    E("sigils", "Sanctum sigils: 0 solved", "open", "Puzzle", [30, 31, 32], ["Sanctum"], ["P131", "P133", "P134", "P150"],
      `<p>Sigil wheels / rings with a central button (P133–P134). Earlier mechanics help described four wheels and a central validation. Realm matching unresolved.</p>
       <p>The Room 46 world map has 8 numbered pins: 8 realms in 8 months (P131).</p>
       <p>The Fenn Aries passport cover (P150) is a highly relevant emblem reference: four spokes with ornamented tips, pentagon centre, eight small glyphs, flame / wave-like outer ring, crown below the title.</p>
       <p><b>Next:</b> compare the passport and the map; read <i>History of Orindia</i> (requested). Do not assign a realm to a door without evidence.</p>`),
    E("flames", "Blue flames: 3 of 4", "active", "Progress", [5, 9, 32], ["Estate grounds", "Apple Orchard", "Schoolhouse"], ["P057", "P140", "P141"],
      `<p>Lit: first exterior gas valve (early playthrough, spot not independently rechecked), the orchard valve (Day 9) and the Schoolhouse valve (Day 32). The fourth is unknown. <b>Next:</b> find the final valve.</p>`),
    E("allowance", "Allowance Token: +2 coins a day, permanently", "solved", "Progress", [32], ["Rotating Gear"], ["P143"],
      `<p>Day 32, "Solved a puzzle, allowance up". The exact puzzle is not recorded. The token adds +2; the new total allowance is not confirmed (an earlier 2 → 4 estimate was never verified).</p>
       <p>Also reported earlier: an upgraded guest / pink room may give +2 allowance for reaching the Antechamber; exact name and repeatability uncertain.</p>`),
    E("perm", "Permanent progress so far", "record", "Progress", [9, 10, 27, 29, 30, 32], ["West Gate Path", "Apple Orchard", "Foundation", "Room 46", "Mine Cart", "Tomb", "Storeroom"], ["P119", "P120", "P143", "P166"],
      `<p>West Gate Path (early), Apple Orchard (Day 9), Foundation placed (basement access Day 32), Room 46 reached (Day 29), Basement Key doors (Day 29), Mine Cart cleared (Day 30), Tomb passage opened (Day 32, persistence not tested), blue flames 3/4, Allowance Token, Mechanarium floorplan acquired (not confirmed drafted), Storeroom upgraded to 3 gems, stars 12 (Day 27), Sanctum keys I, III, VII. Full table on the Puzzles tab.</p>`, { link: "#puzzles/progress" }),

    // ===== Puzzles solved
    E("clock", "Clock Tower: solved, Key III", "solved", "Puzzle", [32], ["Clock Tower"], ["P153", "P154", "P155", "P156", "P157", "P158", "P159", "P160"],
      `<p>Winning order, left to right: <b>5:00 · 5:08 · 5:57 · 6:00 · 7:00 · 8:00 · 8:05 · 9:00</b>. Key III obtained (3/8). Door III not yet confirmed opened.</p>
       <p>The first try (9:00, 8:00, 7:55, 7:05, 7:00, 6:00, 5:57, 5:00) did nothing: the handwritten red note (ascending order) had to be followed, unlike the printed red notes. Full note list on the Puzzles tab.</p>`, { link: "#puzzles/clock" }),
    E("clocktime", "Clock Tower timing", "record", "Mechanic", [32], ["Clock Tower"], ["P153"],
      `<p>The stopped clock first read as 2:30 ("Itscstopped at 2:30 PM, missing a gear I think"); an earlier narrow lookup corrected it to <b>1:30</b>, and mentioned that since patch 1.7 the trigger may also work at 1:30 AM. You missed the window at 3 PM. A Cheat Engine speedhack was suggested for a time skip; not tested or confirmed, and no built-in skip is claimed.</p>`),
    E("maths", "Mathematics worksheets: colour arithmetic", "solved", "Puzzle", [31, 32], ["Classroom"], ["P136", "P146", "P147", "P148"],
      `<p>Blue = +, yellow = −, pink = ×, evaluated left to right; the colour of the following operand sets the operation. Verified against all three grades (Rob 5/12 F, Fomrc 9/12 B−, Penelope 10/12 B+). Full table on the Puzzles tab.</p>
       <p>Still open: P136 says "SIX OR O" (last glyph ambiguous), not fully interpreted. Billiard Room colour mechanics are relevant (P030 / P032).</p>`, { link: "#puzzles/maths" }),
    E("tomb", "Tomb passage opened", "solved", "Navigation", [32], ["Tomb", "Chapel", "Reservoir", "Rotating Gear"], ["P161", "P162", "P163", "P164"],
      `<p>Interacted with the objects held by the statues; the route was solved but the exact order was <b>not preserved</b>. Prior hint: click the objects the statues hold, their arms move; the Chapel's stained-glass Roman numerals and objects give the order.</p>
       <p>The Tomb leads to the Reservoir / Gear network, <b>not</b> the separate Foundation basement you wanted ("Got in, I'm disappointed it doesn't link to the foundation or the basement"). Herbert's four-page letter inside (P161–P164) asks Simon to write his own letter for the next generation.</p>`),
    E("foundation", "Foundation basement access", "solved", "Navigation", [29, 32], ["Foundation", "Underground"], ["P165", "P166"],
      `<p>Foundation placed permanently at <b>B6</b>. Day 29: the Basement Key unlocked the Foundation elevator basement door. Day 32: moved the boxes in the Foundation, found the Hundred Bells card (P165), then got access via the Foundation. The precise internal route is not fully recorded.</p>`),
    E("minecart", "Mine Cart cleared", "solved", "Navigation", [30], ["Mine Cart", "Underground"], ["P126"],
      `<p>Day 30. Correction kept: the <b>cliffside exit is not cleared</b>, only the mine cart.</p>`),
    E("orchard", "Apple Orchard unlocked (code 1128)", "solved", "Code", [5, 8, 9], ["Apple Orchard", "Darkroom"], ["P009", "P048"],
      `<p>Gate found locked Day 5 (P009). Code <b>1128</b>, recorded in conversation as derived from the Darkroom (orchard photo P048); the actual deduction was not preserved. Unlocked Day 9, now a permanent addition.</p>`),
    E("office0303", "Office safe 0303", "solved", "Code", [30], ["Office"], ["P127", "P128", "P129", "P130"],
      `<p>Opened by guess on Day 30. Inside: Red Letter VIII, dated March 3. Failed office attempts reported earlier: 0608, 0503, 0305, 1918, 9083, 0110, 1224, 0302, 6789. Do not assume all safe codes are letter dates.</p>`),
    E("shelter1pm", "Shelter time-lock safe: 1 PM", "solved", "Code", [19], ["Shelter"], ["P093"],
      `<p>Opened with the set time <b>1 PM</b> (around Day 19, from recollection). 11 AM, 3 PM and 2 PM reportedly failed.</p>`),
    E("cart", "Drawing pair CAR / CART = T (Pool, E3)", "solved", "Puzzle", [32], ["Pool"], [],
      `<p>You corrected "coal" to CART: CAR / CART gives the extra letter <b>T</b>, at the Pool, E3. Confirmed by you; not yet tested as part of a message. An earlier claim that this pair was in the Locker Room on Day 5 was wrong: don't move the letter to another coordinate.</p>`),

    // ===== Active / open puzzles
    E("drawings", "Room drawings → safe codes (missing letter cipher)", "active", "Puzzle", [32], ["Pool", "Classroom", "Drawing Room"], [],
      `<p>Your friend said the room drawings help with safes; Alzara: "just like the art, there is a letter missing". Method: write down both depicted object names, find the extra letter, log it by coordinate and room. The grid has 45 cells (5 × 9). Whether the message reads by coordinate, rank order or another scheme is unproven.</p>
       <p>So far: E3 Pool CAR / CART → T. E1 Classroom DEER / DOOR, badge 10: unresolved (they don't differ by a single letter; no forced answer). Fill the interactive grid on the Puzzles tab as you find pairs.</p>`, { link: "#puzzles/drawings" }),
    E("deer", "Classroom E1: DEER / DOOR, badge 10", "open", "Puzzle", [32], ["Classroom"], [],
      `<p>"Classroom E1 deer then door key 10" → "Well it's the badge with the number ten on it". No key came from that badge; badge 10 is <b>not</b> a Sanctum Key. DEER / DOOR differ by more than one letter: unresolved.</p>`),
    E("reservoir", "Reservoir levels: test 6 and 0", "active", "Navigation", [11, 29, 32], ["Reservoir", "Pump Room", "Boiler Room", "Underground"], ["P068", "P069", "P070", "P071", "P072", "P073", "P074", "P144"],
      `<p>"13: dock level, 6 entry level, 0 full drain, I suspect there's something with the entry level".</p>
       <table><thead><tr><th>Level</th><th>Meaning</th><th>Status</th></tr></thead><tbody>
       <tr><td>14</td><td>Fully flooded</td><td>Seen</td></tr><tr><td>13</td><td>Dock level</td><td>Boat crossing done Day 29</td></tr>
       <tr><td>6</td><td>Entry level</td><td>You suspect a purpose; not explored</td></tr><tr><td>0</td><td>Full drain</td><td>Not explored</td></tr></tbody></table>
       <p><b>Next:</b> try 6 and 0 when pump and power are available; tell the dock lead (Key IV) from the station lead (Key VI).</p>`),
    E("gearlock", "Upper gear four-character lock", "open", "Puzzle", [32], ["Rotating Gear"], ["P142", "P145"],
      `<p>Top level of the gear room. Visible current setting: <b>PHI8</b>. Rejected: MOON (no second O on the wheels), SWAN, SONG, BLUE, excavation dates and log numbers ("Nope"). The full alphabet of each wheel is not recorded. <b>Next:</b> list each wheel's characters; find the clue. Don't repeat unsupported guesses.</p>`),
    E("wall", "Foundation basement: dark brick wall", "open", "Puzzle", [32], ["Foundation", "Underground"], ["P166"],
      `<p>A patch of darker brickwork. "Got the access via the foundation, also found this wall which is probably breakable with a special hammer". No tool or solution verified. <b>Next:</b> try a suitable tool when found.</p>`),
    E("cliff", "Cliffside exit obstructed", "open", "Navigation", [30], ["Underground"], ["P126"],
      `<p>Map point 3. Still blocked. <b>Next:</b> look for an independent route.</p>`),
    E("gearrooms", "Rotating Gear side rooms", "active", "Navigation", [30, 32], ["Rotating Gear", "Underground"], ["P125", "P142"],
      `<p>The upper and lower levels move differently: one moves one position, the other two (as observed). Reversing the return direction reached a concealed <b>left</b> side room; opened a shortcut there and found Foreman's Log 608. The <b>right</b> concealed room is still unconfirmed. Day 32: routed power, the red door activated, and you found the upper access to the Rotating Gear ("It's the top access of the gear room").</p>`),
    E("lever", "Greenhouse lever / Broken Lever", "open", "Puzzle", [7, 27, 31], ["Greenhouse", "Locker Room", "Antechamber"], ["P033", "P114"],
      `<p>Note P033: the Greenhouse lever is broken again; no time to put in a new work order before Simon; ensure the west and east levers are functional. Broken Lever found in the Locker Room (Day 31). Repair not confirmed. <b>Next:</b> test the Broken Lever.</p>`),
    E("lab", "Laboratory and utility puzzles", "open", "Puzzle", [5], ["Laboratory", "Utility Closet", "Boiler Room"], ["P011", "P012", "P013", "P014", "P015", "P028"],
      `<p>Lab boards: tag / stag-like sketches, geometry, periodic elements, arrows, and a machine that needs power piped from the Boiler Room (P015). No lab solution recorded.</p>
       <p>Fusebox card (P028): pressing any green button activates blue; press a blue indicator next to a red one to activate purple; five purple indicators activate the sixth. Sticky note: detailed instructions by electronic mail to the client address. No final combination recorded.</p>
       <p><b>Next:</b> power the lab and inspect the notes.</p>`),
    E("music", "Sheet music: 6 of 8 pages", "active", "Puzzle", [9, 13, 20, 25], ["Music Room"], ["P098", "P099", "P100", "P101", "P060", "P082", "P109"],
      `<p>Photographed: pages 1–4 (P098–P101), 5 (P060), 8 (P082, again P109). Pages 6 and 7 not found. Bold words likely matter: p1 FIRST, p2 WORDS, p8 MESSAGE; p3 possibly YOU, p4 possibly DO (not verified); p5 needs a fresh read. Treble clef noted in a verse. Lyrics read from your photos are on the Puzzles tab.</p>
       <p><b>Next:</b> find pages 6 and 7; verify the bold words.</p>`, { link: "#puzzles/music" }),
    E("stones", "Carved stones E and T", "active", "Puzzle", [13, 30], ["Underground"], ["P083"],
      `<p>Engraved stone E (P083, Day 13) and engraved T (your report, Day 30). Page 8 of the sheet music talks about "stones cut by hand, and letters wrought".</p>`),
    E("colours", "Colour worksheets: Freddy and Caleb", "open", "Puzzle", [32], ["Classroom", "Schoolhouse"], ["P140", "P141"],
      `<p>Freddy B− 9/12; Caleb 2/12, teacher: "You must really like red!". Both list red as favourite colour. Freddy coloured the flags (crown / pointed yellow, angular orange, hourglass green), banana yellow, hydrant red, pumpkin orange, pond blue, broccoli green, a purple creature, red wagon, a yellow rolled object, grapes purple. Caleb coloured the three flags, hydrant and wagon red, nothing else.</p>
       <p>Likely the flags are wrong on both if the hydrant and wagon give Caleb his two right answers; not proven. Caleb shares a first name with Caleb Manning; no confirmed link.</p>`),
    E("sacred", "SACRED acrostic poem and the swan", "open", "Puzzle", [32], [], ["P151", "P152"],
      `<blockquote>Southward I see a swan,<br>Ashen like sands of the shore,<br>Carried by westwardly winds,<br>Rogue like the moon of the north.<br>Eastward I see a crow,<br>Dark are the days coming fourth.</blockquote>
       <p>Acrostic SACRED. Swan south, crow east, rogue moon north, westward winds. "fourth" spelling kept. Unidentified outline symbol at the bottom. P152: swan figurine, a stone-like piece, the poem nearby. Don't assume the Clock Tower key and this poem are one puzzle. The rogue moon also appears in the key riddle and the Room 46 investigator notes.</p>`),
    E("rogue", "Rogue moon door", "open", "Puzzle", [31], ["Underground", "Sanctum"], ["P135"],
      `<p>Alzara: dark waters; a door marked by a rogue moon; always locked yet has no key. The crescent-and-dot symbol later appeared with the Sanctum riddle and the investigator's notes. Location and meaning unresolved.</p>`),
    E("investig", "Investigator's 'Where is Room 46' notes", "record", "Document", [31], ["Room 46"], ["P135"],
      `<p>Rogue moon diagram, crossed-out locations, the Tomb hypothesis crossed out as a red herring, "GROTTO!!!" circled. Use the image for the exact edits; don't treat every crossed-out line as fact.</p>`),
    E("kirk", "Kirk Darren is a pseudonym", "open", "People", [31], [], ["P137"],
      `<p>Green note says so explicitly. Real identity unknown.</p>`),
    E("treasure", "Treasure maps: A5 and E5", "solved", "Mechanic", [12, 31], ["Estate grounds"], ["P080", "P138"],
      `<p>Day 12 map marked the westmost rank 5 (A5). Day 31 map: X at the eastmost rank 5 (E5); dug with the shovel, got coins and gems. How to dig: enter the mapped room, inspect the map, prompt "Time to start digging!", look down without moving.</p>`),
    E("poolchests", "Three submerged chests in the Pool", "open", "Puzzle", [31], ["Pool"], [],
      `<p>The Pool was drained earlier and gave only coins. Day 31: three chests under water. Not opened.</p>`),
    E("mainframe", "Mainframe / sealed network", "open", "Lore", [19], ["Shelter"], ["P093"],
      `<p>Shelter note: Red Guard due tomorrow, remote terminal access disabled, sealed network mainframe, three people in the Shelter, unwilling to retire it. No confirmed access. The red door turned out to be the top of the gear room, not the mainframe.</p>`),
    E("orindia", "Read History of Orindia", "open", "Lore", [7, 12, 31], ["Library"], ["P035", "P079"],
      `<p>Requested at the Library (by Caleb Manning). Requests become available on the next Library draft. Not yet confirmed read. Needed for the Sanctum sigils.</p>`),
    E("cloister", "Cloister statue: Orinda / Rynna", "open", "Lore", [9], ["Cloister", "Chapel"], ["P058", "P059"],
      `<p>The groundskeeper proposes replacing Orinda with Rynna (Rynna is depicted in the Chapel, P059). Anne Babbage is the person who heard the proposal, not the replacement. The inner garth entry is forgotten; no solution.</p>`),
    E("busts", "Busts and statue numbers", "open", "Puzzle", [30], ["Underground"], ["P115"],
      `<p>Numbered bust / statue inscriptions <b>505953</b> and <b>43</b>; four bust places, one missing (Marigold); Chamber of Mirrors. Underground robed statue holding a book and another object (P115).</p>`),
    E("portraits", "Portraits and the chair", "active", "Puzzle", [8, 32], ["Drawing Room", "Darkroom"], ["P050", "P149"],
      `<p>Latest Alzara vision: an old man in an old chair used across generations, secret portraits each with its own ending, all in the same chair; three busts, one drawing in the Drawing Room; a woman painting in a hidden or set-aside room. <b>Next:</b> compare portraits and furniture; find the hidden studio. Don't equate the painter with Mary without evidence.</p>`),
    E("mary", "Mary Jones = Samantha Hayes?", "theory", "People", [8, 32], ["Foundation"], ["P045", "P149", "P165", "P087"],
      `<p><b>Direct evidence:</b> the Samantha Hayes diplomatic passport portrait (P149) looks identical to Mary's missing-person portrait (P045): same beret, hair, jacket, pose and background. The Hundred Bells Tea Room is where Mary was last seen; the Foundation card (P165) says HUNDRED BELLS, "Sandy Heights 5 pm", teapot on a pedestal; Hundred Bells is on the Reddington map (P087).</p>
       <p><b>Hypothesis:</b> Samantha Hayes may be Mary's alternate identity / diplomatic cover, maybe tied to the reported cross-border smuggling. The passport predates the disappearance by years; its red X could mean cancellation or something else. 5 pm ≠ 3:45 PM and the card has no date. Noticed during the archive review; not an outside spoiler.</p>
       <p><b>Next:</b> compare geography (Trinsdale vs Sandy Heights) and correspondence.</p>`),
    E("redletters", "Eight red envelopes", "active", "Lore", [30], ["Office"], ["P127", "P128", "P129", "P130"],
      `<p>Only Red Letter VIII is recorded by number. Alzara: eight hands, seven letters read. Your theory: Simon writes the eighth. Herbert's Tomb letter asks Simon to write his own letter, which fits but doesn't prove it. <b>Next:</b> collect the remaining letters.</p>`),
    E("letterVIII", "Red Letter VIII, signed X", "record", "Document", [30], ["Office"], ["P127", "P128", "P129", "P130"],
      `<p>Blackmail operation: stolen envelopes returned, dated March 3, no copies claimed; the threat was to the nephew's social prospects, not his life; correspondence should be kept in safes.</p>`),
    E("mechanarium", "Mechanarium floorplan", "open", "Progress", [30], [], [],
      `<p>New floorplan acquired Day 30. Not confirmed drafted.</p>`),
    E("vaultking", "Vault and king leads (Keys II and V)", "open", "Puzzle", [30], ["Vault"], ["P132", "P112"],
      `<p>Key II: "locked tight in the vault of a bank". Key V: "held by a king on his throne". <b>Next:</b> follow when available.</p>`),
    E("swimbird", "Swim Bird: request and ledger", "record", "Lore", [12, 13], ["Library"], ["P079", "P084"],
      `<p>Requested Day 12; borrowing record Day 13. Ledger on the People tab. Latest checkout: Simon P. Jones, Nov 19 '93, which places the exploration in 1993.</p>`),
    E("giftshop", "Gift Shop catalogue and purchases", "record", "Mechanic", [30, 31], ["Gift Shop", "Office", "Conference Room", "Casino"], ["P124"],
      `<p>Tee 10, lunch box 15, swim trunks 40, Dirigiblocks console edition (price unknown), Swim Bird plushie 110, Blue Tents (price unknown). Office + Conference Room funding trick gave 40 on Day 30; you bought an item (likely the trunks). Day 31 the Casino raised 110; you "bought pool room thing", exact purchase ambiguous.</p>`),

    // ===== Lore and documents
    E("babbage", "Mrs. Babbage rebukes Christoph", "record", "Document", [4], [], ["P004"],
      `<p>Third unexplained absence of him and the car that month.</p>`),
    E("fruit", "Fruit order to Bridgette", "record", "Document", [4], ["Pantry", "Kitchen"], ["P005"],
      `<p>Five apples, five bananas, five oranges; an extra guest expected; 50 steps considered sufficient; change to Pantry.</p>`),
    E("xmas", "Christmas tree / family photo", "record", "Document", [4], [], ["P006"], `<p>Family photo with a Christmas tree.</p>`),
    E("denny", "Denny Revane dismissed", "record", "Document", [5], ["Hovel", "Toolshed"], ["P008", "P027"],
      `<p>Groundskeeper dismissed immediately; vacate the Hovel by 20 March and return estate tools to the Toolshed; signed by Anne Babbage, house manager. Return-to-sender mail (P027).</p>`),
    E("sinclairletter", "Letter to Sinclair", "record", "Document", [5], ["Billiard Room"], ["P010"],
      `<p>Thanks him for a weekend hunt with Lord Evanson and a mathematical Billiard Room variant; Sinclair had been absent and unwell.</p>`),
    E("thompson", "Kimberly Thompson, SYNKA Labs", "record", "Document", [5], ["Laboratory"], ["P016", "P023"],
      `<p>Assigned for a month to help Moore with turbine tests; couldn't find the Laboratory for three days. Packing slip: packed 11-5, K. Thompson, dept 604, serial looks like 1157770, 1 Amateur Lockpick Kit, 2 gems, 2 keys, invoice 627, printed number 5254.</p>`),
    E("westred", "Red note: west-wing doors more likely locked", "record", "Document", [5, 20], [], ["P017", "P106"],
      `<p>Red notes claim west-wing doors are more likely to be locked (P017, repeated P106). Kept separate from verified drafting behaviour.</p>`),
    E("redprince", "The Red Prince (book)", "record", "Lore", [5, 29], [], ["P018", "P019", "P020"],
      `<p>First pages: red throne and crown, red objects, the prince's preference for red. The Room 46 credits answer it: favourite colour blue, blue crown. Possible allegory for Simon and his mother; not confirmed.</p>`),
    E("draftpool", "Drafting pool rules card", "record", "Mechanic", [5], [], ["P021"],
      `<p>Potential floorplans; three random choices drawn each draft; odds change with the room's position and time; some rooms are rarer; newly added floorplans may stay in the pool for the rest of the day; no rerolls indicated on the card. Read the original for the exact wording.</p>`),
    E("dad", "Father's letter and envelope", "record", "Document", [5], [], ["P024", "P025", "P026"],
      `<p>Almost seven years since the summer trips to the house; Herbert planned the adventure and wanted Simon excited; his final project was joyful. Envelope: SKB 6789; Simon P. Jones, Mount Holly Estate, Fenn Aries 63080.</p>`),
    E("billiard", "Billiard and Antechamber notes", "record", "Document", [7], ["Billiard Room", "Antechamber"], ["P030", "P031", "P032"],
      `<p>Magnified notes from the Billiard Room and the Antechamber. Billiard colour mechanics relate to the maths worksheets.</p>`),
    E("booklist", "Bridgette's book-title list", "open", "Puzzle", [7], ["Library"], ["P034"],
      `<p>Flight of the Queen, March of the Count, Fall of the Lord, Passing of the Barons, Herrings of the Major (maybe Hearings; the note itself flags the handwriting). Most titles red except March of the Count. "White trees" came up in earlier discussion; unresolved. May be separate from the music puzzle.</p>`),
    E("libreq", "Library request form", "record", "Document", [7, 12], ["Library"], ["P035", "P079"],
      `<p>Sightseer's Guide to Reddington (Andrew Darle); Swim Bird (Marion Marigold); The Fixed Stars (Richard Witt); History of Orindia (Caleb Manning); EPCW Pump System User Manual; Drafting Strategy: Architectural Digest (Vol. 3).</p>`),
    E("airplane", "Airplane and floorplan drawings", "open", "Puzzle", [7, 9], [], ["P036", "P062"],
      `<p>Airplane and floorplan boards; the childhood journal's model airplane thrown into the bushes. Unresolved.</p>`),
    E("news", "Day 8 newspapers (Archives)", "record", "Lore", [8], ["Archives"], ["P039", "P040", "P041", "P042", "P043", "P044", "P045", "P046", "P047"],
      `<p>Marion Marigold's literary award and interview; Caleb Manning and Phillip White detained; Ruffington Press statement; Marigold drops her publisher; Manning / White photo; Mary Jones missing; Royal Museum heist. Dates on the People tab.</p>`),
    E("darkroom", "Darkroom prints", "record", "Document", [8], ["Darkroom"], ["P048", "P049", "P050"],
      `<p>Orchard image; H.S. requests another print of her Ladyship for the West Wing and an enlarged orchard photograph, the previous development too dark; a portrait.</p>`),
    E("grounds", "Groundskeeper journal", "record", "Document", [9], ["Estate grounds", "Greenhouse", "Cloister", "Apple Orchard"], ["P052", "P053", "P054", "P055", "P056", "P057", "P058", "P059"],
      `<p>Duties, green rooms, the soil survey grid and results (soil quality / barren squares, maybe related to green-room drafting; no full coordinate transcription), smudge pots, the gas valve, Cloister Orinda / Rynna and the inner garth.</p>`),
    E("childhood", "Childhood journal and Simon letter", "record", "Document", [9], [], ["P061", "P062", "P063", "P064"],
      `<p>Older sibling's journal: Simon at camp, the sibling dislikes sharing toys, room and snacks; Simon read the journal and threw the model airplane into the bushes; a birthday outing threat. Separate letter from Simon (P064).</p>`),
    E("pump", "EPCW Pump System and Boiler Room", "record", "Mechanic", [11, 20], ["Pump Room", "Boiler Room", "Reservoir"], ["P068", "P069", "P070", "P071", "P072", "P073", "P074", "P075", "P076", "P077", "P102", "P103"],
      `<p>Control panel picks the source; pump lever sets the water flow direction; tank switch changes tank. The reserve tank helps for larger amounts; power via the Boiler Room. Manual borrower list in P068. Boiler configurations P075–P077; pipes and lever P102–P103. You worked out Boiler power before Room 46. Boiler elevator first didn't work; routing steam to the elevator red pipe / green tanks was suggested (configurations reportedly persist; not verified).</p>`),
    E("reddington", "Sightseer's Guide to Reddington map", "record", "Lore", [15], [], ["P087"],
      `<p>Hundred Bells, a lake, the estate and other landmarks. The book's text wasn't recovered; the map is.</p>`),
    E("courtney", "Courtney's letter (Shelter)", "record", "Lore", [18, 19, 20, 21], ["Shelter"], ["P095", "P096", "P097"],
      `<p>Calls Mary her cousin and the recipient uncle. Mary's disappearance; a suspected uncle; a clandestine red-border crossing in September to the southern seafront (hearsay: Herbert helped her); the Ruby Crown theft; two of eight rubies resurfacing; hopes Mary is safe.</p>`),
    E("greathall", "Great Hall partitioning plan", "open", "Document", [25], ["Great Hall"], ["P110"], `<p>Cover photographed. Unresolved clue.</p>`),
    E("herbert46", "Herbert's inheritance letter", "record", "Document", [29], ["Room 46"], ["P121", "P122", "P123"],
      `<p>"Dear Baron, Mt. Holly is your home"; Herbert never had a Room 46 of his own to reach; encourages dreams beyond inheritance. Sign-off possibly "Orinn Nevarei" (uncertain reading).</p>`),
    E("log608", "Foreman's Log 608", "record", "Document", [30], ["Rotating Gear", "Underground"], ["P125"],
      `<p>5.3.1918, Scripps & Rudford Mining Company, Excavation Department. After nearly 3 years of excavation (so about 1915), closing the tunnels in June after reinforcing the main cavern; a historically significant find that can't be shared yet; maybe generations before it's reopened. Month / day order inferred from "the following June".</p>`),
    E("log228", "Foreman's Log 228: the flooded station", "record", "Document", [32], ["Reservoir"], ["P144"],
      `<blockquote>After 10 days of pumping water up from the underground spring, the reservoir has finally been filled. It's a shame that the old station had to be flooded as a consequence of this action, but I suspect that may have been the actual reason they chose to build the reservoir here and as an engineer I agree that flooding is preferable to collapsing the entire tunnel.</blockquote>
       <p>Dated 3.1.1917. Second paragraph: water supply no longer limited, more steam use possible; steam hoists at the main site expected to run 24 hours a day next month (last line slightly blurred). The station predates the reservoir. Likely tied to Key VI ("a station"), separate from the Key IV docks lead.</p>`),
    E("hundred", "Hundred Bells card (Foundation boxes)", "record", "Document", [32], ["Foundation"], ["P165"],
      `<p>HUNDRED BELLS, handwritten "Sandy Heights 5 pm", a teapot on a pedestal. Not the disappearance appointment (3:45 PM, no date on the card).</p>`),
    E("herberttomb", "Herbert's Tomb letter", "record", "Document", [32], ["Tomb"], ["P161", "P162", "P163", "P164"],
      `<p>Four pages; asks Simon to write his own letter for the next generation. Shares themes of family inheritance with the Room 46 letter: a thematic link, not proof of a shared puzzle.</p>`),
    E("passport", "Samantha Hayes passport", "record", "Document", [32], [], ["P149", "P150"],
      `<p>International Passport, Diplomatic Pass 455, FA815544. Hayes, Samantha; Ariesian; D.O.B. 1/12/54; female; issued 1/10/84, expires 1/10/94; signed Samantha Hayes. Red X across the data. Cover: Fenn Aries, gold sigil and crown on red.</p>`),
    E("rubycrown", "Ruby Crown and Black Water", "record", "Lore", [8, 20], [], ["P041", "P046", "P047", "P095", "P096", "P097"],
      `<p>RLCF calls itself "The Children of Black Water"; authorities believed it responsible (not confirmed). The royal museum in the capital of Fenn Aries, closed exhibits only for nobility; the Ruby Crown of Orinda Aries rumoured missing, value historical more than material, possible political motive. Courtney ties Mary's September crossing to the theft; speculation, not proof.</p>`),

    // ===== Visions
    E("v-rogue", "Vision: dark waters, rogue moon", "theory", "Vision", [], ["Underground"], [],
      `<p>Dark waters; a door marked by a rogue moon; always locked yet has no key.</p>`),
    E("v-rumpus", "Vision: eight letters (Rumpus)", "theory", "Vision", [], ["Rumpus Room"], [],
      `<blockquote>Image becoming clear, crashed car, in front of the place, darkened cloud of ruin familiar to us both, run down and in disrepair, right red envelopes resting upon 8 pedestals, in these 8 envelopes are 8 letters penned by 8 different hands, eight of which I will only find and read 7 (maybe I write the 8th?) just like the art, there is a letter missing</blockquote>
       <p>Your reaction: "Oh god what am I getting into haha". The crashed car may relate to the missing driver; no proof. "Just like the art, there is a letter missing" now points at the drawings cipher.</p>`),
    E("v-shadow", "Vision: shadow, boy, statue", "theory", "Vision", [], ["Underground"], ["P115"],
      `<blockquote>yes, fog clearing, shadow in doorway of red room (photo one), silent footsteps in hallways, an unlatched gate I did not open? Missing item I didn't take in a room, young boy watched from afar, once was brave, now afraid, statue underground.</blockquote>
       <p>A robed statue was later seen underground (P115); the red door was opened with Boiler power. Not established that these are the vision's red room and gate.</p>`),
    E("v-leaves", "Vision Day 32: leaves, portraits, chair", "theory", "Vision", [32], ["Drawing Room"], [],
      `<blockquote>Leaves, image is becoming clear, the tent, forest, hears the pattering steps of children running in the forest, joyful echo of laughter in the caught yard, old man sitting in an older chair, seat served many génération, each with own stories (3 busts, one drawing in drawing room), secrets portraits, each with own ending, but all in the same chair, woman painting in weird room as if hidden or left aside</blockquote>
       <p>The repeated chair stands out; compare chairs in portraits and rooms. Three busts and a Drawing Room drawing were your own addition. The earlier four-bust setup with one missing Marigold may be a different arrangement. Tent / forest / children may mean the grounds or family childhood; no tent found yet.</p>`),

    // ===== Theories
    E("t-eighth", "Theory: Simon writes the eighth red letter", "theory", "Lore", [32], [], ["P161"], `<p>Supported thematically by Herbert's Tomb letter; not confirmed.</p>`),
    E("t-six", "Theory: Reservoir level 6 has its own purpose", "theory", "Navigation", [32], ["Reservoir"], [], `<p>Distinct from dock level 13 and full drain 0.</p>`),
    E("t-wheels", "Theory: the gear lock's wheels have restricted alphabets", "theory", "Puzzle", [32], ["Rotating Gear"], ["P145"], `<p>MOON doesn't fit (no second O).</p>`),
    E("t-hammer", "Theory: the dark wall breaks with a special hammer", "theory", "Puzzle", [32], ["Foundation"], ["P166"], `<p>Your hypothesis; untested.</p>`),
    E("t-chair", "Theory: portraits and the chair link the family stories", "theory", "Lore", [32], ["Drawing Room"], [], `<p>The hidden painting woman is unknown.</p>`),
    E("t-deeper", "The game goes deeper after Room 46", "theory", "Progress", [30], ["Room 46"], [], `<p>Pursue clues yourself, with mechanics help only when wanted.</p>`),
    E("t-keyIV", "Key IV: beneath the docks = Reservoir / submerged stairs?", "theory", "Puzzle", [32], ["Reservoir"], ["P132", "P144"], `<p>Hypothesis from the riddle line "the fourth down below, beneath all the docks".</p>`),
    E("t-keyVI", "Key VI: the flooded station?", "theory", "Puzzle", [32], ["Reservoir"], ["P132", "P144"], `<p>"The sixth in a station, left by one of your own" + Foreman's Log 228's flooded old station.</p>`),

    // ===== Mechanics / strategy
    E("strategy", "Drafting and resource notes", "record", "Mechanic", [10, 27], ["Freezer", "Coat Check", "Storeroom"], [],
      `<p>Freezer stores resources; Coat Check can keep items. Rooms reset daily apart from permanent additions and certain unlocks. Keep useful keys and gems, favour connected routes with several exits, avoid overextending for one dead end. Room 46 came from coordinated key / lever / pump access, not just reaching high ranks. Earlier troubles: traded for silver keys, reached the Hall of Mirrors with no resources left, ran out of steps. Secret Garden and silver keys don't fit the basement lock.</p>`),
    E("fountain", "Fountain drained, basement entrance", "solved", "Navigation", [20, 29], ["Fountain", "Underground"], ["P126"],
      `<p>Drained earlier, which revealed a locked basement entrance; the Basement Key unlocked it on Day 29 (map point 5).</p>`),
    E("pooldrain", "Pool drained", "record", "Mechanic", [20], ["Pool"], [],
      `<p>Drained earlier: only coins then. Three underwater chests seen on Day 31.</p>`),
    E("musicroomkey", "Music Room key rule (from earlier help)", "record", "Mechanic", [31], ["Music Room"], [],
      `<p>Earlier narrow lookup: rank 9 or late time (after 7:05 PM), or after 36 other rooms. Not established by you as a guaranteed rule. The Music Room had earlier given you the Secret Garden key.</p>`),
    E("floorplans", "Floorplan collection (Day 10)", "record", "Progress", [10], [], ["P067"],
      `<p>Earlier inventory listed 54 rooms including 4 outer rooms. Outer options seen: Shelter, Toolshed, Hovel, Shrine, Trading Post (and Root Cellar in P088).</p>`),

    // ===== Corrections log
    E("c-reddoor", "Correction: the red door is the top of the gear room", "check", "Correction", [32], ["Rotating Gear"], [], `<p>Not the sealed-network mainframe.</p>`),
    E("c-anne", "Correction: Rynna, not Anne, is the proposed statue", "check", "Correction", [9], ["Cloister"], [], `<p>Anne Babbage heard the suggestion.</p>`),
    E("c-allow", "Correction: current allowance unknown", "check", "Correction", [32], [], [], `<p>The token adds two; the total isn't necessarily four.</p>`),
    E("c-clock", "Correction: don't reuse the failed clock order", "check", "Correction", [32], ["Clock Tower"], [], `<p>The literal descending reading did nothing.</p>`),

    // ===== Seen in your photos (new, from building this page)
    E("s-day9", "Day 9 stats differ between notes and photo", "check", "Seen in photos", [9], [], ["P065", "P066"],
      `<p>The journal says 22 rooms, rank 7, 76 steps, 4 items, 0 new rooms. The results screen in P066 shows <b>Ordinary Villa, 25 rooms, rank 7, 75 steps, 6 items, 4 new rooms</b>. The photo is probably right.</p>`),
    E("s-day6", "Day 6 outer room was the Shrine", "check", "Seen in photos", [6], ["Shrine", "Hovel"], ["P029", "P022"],
      `<p>The journal says "Hovel outer room" for Day 6, but the Day 6 blueprint (P029) shows the <b>Shrine</b> ("Make an offering, receive a blessing"). The Hovel was Day 5's outer room (P022).</p>`),
    E("s-lever", "Broken Lever already in your Day 27 inventory", "check", "Seen in photos", [27, 31], ["Locker Room"], ["P114"],
      `<p>The notes date the Broken Lever to the Locker Room on Day 31, but the Day 27 blueprint (P114) already lists Metal Detector, <b>Broken Lever</b> and Keycard.</p>`),
    E("s-foundation", "Foundation is at B6 in every photo", "check", "Seen in photos", [18, 32], ["Foundation"], ["P092", "P094", "P104", "P111", "P119", "P139"],
      `<p>The notes say "approx B6, check map". Every layout from P092 on shows the Foundation at B6, so that's verified.</p>`),
    E("s-vault", "You've drafted a Vault before", "check", "Seen in photos", [25], ["Vault"], ["P112"],
      `<p>Layout P112 (Days 25–27) has a Vault at A3 showing +40 coins. Only a note that the room exists in your pool; nothing here says what Key II needs.</p>`),
    E("s-music", "Where your Music Rooms landed", "check", "Seen in photos", [14, 20, 25], ["Music Room"], ["P086", "P104", "P111"],
      `<p>D2 on Day 14 (P086), D7 in P104, E8 in P111. Key VII came from a late / high Music Room on Day 31.</p>`),
    E("s-envelope", "Red envelope icon on the blueprint", "check", "Seen in photos", [20, 27, 31], [], ["P105", "P107", "P108", "P111", "P112", "P113", "P114", "P139"],
      `<p>From P105 on, a red envelope icon sits on the blueprint screen beside the room preview.</p>`),
    E("s-inv", "Inventories and counters from the blueprints", "record", "Seen in photos", [4, 6, 7, 17, 27], [], ["P007", "P029", "P038", "P091", "P114"],
      `<p>Day 4: Metal Detector, Sleeping Mask, Coin Purse, Sledge Hammer, Watering Can; stars 2. Day 6: Lock Pick, Magnifying Glass; keys 4, gems 5, coins 0, dice 1. Day 7: Salt, Keycard, Car Keys, Magnifying Glass; steps 25, keys 1, gems 2, coins 11; allowance 2. Day 17: Metal Detector, Coin Purse, Compass; Blessing of the General (3); steps 35, keys 1, gems 0, coins 1; allowance 2; stars 10. Day 27: Metal Detector, Broken Lever, Keycard; steps 45, keys 9, gems 7, coins 39; allowance 2; stars 12.</p>`)
  ];

  // ---- connections: my inferences, built only from things already in ju's archive -----------
  // conf: strong | medium | weak. No game knowledge, no walkthroughs: each one cites the two (or more)
  // pieces of ju's own evidence it joins, and says what would confirm or kill it.
  const C = (id, title, conf, rooms, photos, links, body) => E(id, title, "link", "Connection", [], rooms, photos, body, { conf, links });
  entries.push(
    C("x-sixoro", "'SIX OR O' and the two untested Reservoir levels", "medium", ["Reservoir", "Classroom"], ["P136", "P069"], ["reservoir", "maths", "t-six"],
      `<p>The handwritten maths sheet (P136) says <b>SIX OR O</b>. The only two Reservoir levels you haven't explored are <b>6</b> (entry) and <b>0</b> (full drain). Same pair of numbers, and you already suspected level 6. Worth trying both on your next pump run before reading more into the sheet.</p>`),
    C("x-tagstag", "Lab boards TAG / STAG look like a drawing pair", "strong", ["Laboratory", "Pool"], ["P011", "P012"], ["drawings", "cart", "lab"],
      `<p>The two Laboratory boards are labelled in your archive as a <b>tag</b> sketch and a <b>stag</b> sketch (P011, P012). That is the same shape as CAR / CART in the Pool: two objects whose names differ by one letter, here <b>S</b>. If the drawings cipher works per room, log S against wherever the Laboratory sits when you see it (it was E1 on Day 5, E5 in P107, E6 in P111), and check which coordinate rule makes T and S fit.</p>`),
    C("x-major", "Key VII 'major', the Music Room tile and sheet page 1", "strong", ["Music Room", "Sanctum"], ["P132", "P098", "P104", "P111"], ["sanctumkeys", "music", "musicroomkey"],
      `<p>Three things use the same word. The riddle: "The seventh is <b>major</b> if you draft it quite late". The Music Room tile on your blueprints reads "1 Major 🔑 1 Minor 🔑" (visible in P104 and P111). Sheet music page 1: "The <b>key</b> you seek in <b>major</b> tongue". Key VII came out of a late Music Room, so the riddle line is confirmed; it also suggests the Music Room has a <b>minor</b> key you haven't taken yet, and that page 1's "major tongue" line talks about the same room.</p>`),
    C("x-stones", "Carved stones spell the message from page 8", "strong", ["Underground", "Music Room"], ["P082", "P083"], ["stones", "music"],
      `<p>Page 8: "<b>Stones cut by hand, and letters wrought / Do spell our secrets</b> carved from thought, / A message read is often lost / Among the bold words". You've found carved stones with single letters (E, T). Reading those two lines literally, the stones are letters of a word or phrase, and the bold words on the eight pages tell you what to do with it. Collect every carved letter with where you found it.</p>`),
    C("x-firstwords", "'Find here within these first words sung'", "medium", ["Music Room"], ["P098", "P099", "P100", "P101", "P060", "P082"], ["music"],
      `<p>The bold words you have run FIRST · WORDS · (you?) · (do?) · ? · ? · ? · MESSAGE, which already reads like a sentence that starts "First words … message". Page 1 says "Find here within these <b>first words</b> sung". So the bold words may be the instruction, and the first word of each line (or of each page) may be what it points to. On the pages you have, the line-initial words are: Find / The / But / The · Among / A / In / A · The / That / Are / And · White / Do / And / We · Trees / The / The / With · Stones / Do / A / Among. Pages 6 and 7 are still missing, so treat this as a way to read them once found.</p>`),
    C("x-letter", "Three clues say 'a letter is missing'", "strong", ["Pool", "Classroom", "Music Room"], ["P082"], ["drawings", "v-rumpus", "music"],
      `<p>Alzara: "just like the art, there is a letter missing". Page 8's last line: "The note is read, the <b>letter</b> is not …". The drawings: CAR / CART leaves one letter over. Three separate sources point at the same mechanic, which is good evidence the drawings cipher is a real puzzle and not a coincidence.</p>`),
    C("x-deer", "DEER / DOOR: one of the two names is probably misread", "medium", ["Classroom"], [], ["deer", "drawings"],
      `<p>Every other pair (CAR / CART, TAG / STAG) differs by exactly one added letter. DEER / DOOR differs by two swapped letters, so it doesn't follow the pattern. Likely one of the two drawings has a different name than the one you wrote down. Look again at both pictures and try other names for each object.</p>`),
    C("x-margle", "A detective borrowed Swim Bird eight days after Mary vanished", "strong", ["Library"], ["P084", "P045"], ["swimbird", "mary"],
      `<p>Mary's disappearance was reported on <b>22 Feb 1987</b>. The Swim Bird ledger shows <b>Det. Bon Margle</b> borrowing her book on <b>Mar 2 '87</b>. So someone investigated Mary at Mt. Holly, using her own book. "Margle" also echoes "Marigold" (the reading is uncertain).</p>`),
    C("x-sixkey", "Level 6 and Key VI", "weak", ["Reservoir"], ["P132", "P144"], ["t-keyVI", "reservoir"],
      `<p>The station key is the <b>sixth</b>, and the level you suspect is <b>6</b>. Foreman's Log 228 says the old station was flooded when the reservoir was filled. If a partial drain to 6 is what opens the "entry", this would be the station. Could be a coincidence of numbers.</p>`),
    C("x-docks", "Key IV 'beneath all the docks' and dock level 13", "medium", ["Reservoir"], ["P132", "P126"], ["t-keyIV", "reservoir"],
      `<p>The map shows two boat docks on the Reservoir and you crossed at level 13, dock level. "Beneath the docks" then reads as under the water line at the docks, which only a lower level would expose. Same test as the 6 / 0 run.</p>`),
    C("x-roguemoon", "Rogue moon of the north", "medium", ["Underground", "Sanctum"], ["P151", "P135", "P126"], ["sacred", "rogue", "v-rogue"],
      `<p>The SACRED poem places the rogue moon in the <b>north</b> ("Rogue like the moon of the north"). The vision puts the rogue-moon door by dark waters. On the underground map the northern route is the North Lever (point 9) past the Rotating Gear, above the Reservoir. If the poem's directions are literal, the door is somewhere north in that network.</p>`),
    C("x-sacredgear", "SACRED's animals and the gear lock", "weak", ["Rotating Gear"], ["P151", "P145"], ["gearlock", "sacred"],
      `<p>You already tried SWAN on the four-character lock. The poem has one more four-letter answer-shaped word, <b>CROW</b> (eastward), plus MOON (ruled out). Only worth a try if C, R, O and W are on the wheels: list the alphabets first.</p>`),
    C("x-orin", "Orinda, Orindia, Orinn", "weak", ["Cloister", "Room 46"], ["P058", "P121", "P035"], ["cloister", "herbert46", "orindia"],
      `<p>The Cloister statue Orinda, the Ruby Crown of <b>Orinda</b> Aries, <i>History of <b>Orin</b>dia</i>, and the uncertain sign-off "<b>Orinn</b> Nevarei" on Herbert's Room 46 letter all share a root. If the sign-off reading is right, the letter's author is tied to the same royal line as the crown. Re-read the signature on P123.</p>`),
    C("x-red", "Everyone likes red", "medium", ["Classroom"], ["P018", "P140", "P141", "P120"], ["colours", "redprince", "room46"],
      `<p>The Red Prince prefers red; both children on the colour sheets list red as their favourite and Caleb coloured everything red; the credits end with the favourite colour becoming <b>blue</b>. The colour sheets may be testing the same idea: the "right" colours are the real ones, not the favourite. Fits your guess that the flags are what both kids got wrong.</p>`),
    C("x-driver", "Missing drivers and the crashed car", "weak", [], ["P004", "P045"], ["babbage", "v-rumpus", "mary"],
      `<p>Christoph and the car were absent three times in a month (P004); Mary's carriage driver "cannot be located" (P045); Alzara saw a crashed car in front of a ruined place. Your notes already flag the motif. One more link: if Mary left by car or carriage arranged from the estate, Christoph's absences are the place to look for dates.</p>`),
    C("x-pseudonym", "Pseudonyms everywhere", "weak", [], ["P137", "P039", "P149", "P087"], ["kirk", "mary"],
      `<p>Mary wrote as Marion Marigold, may have travelled as Samantha Hayes, and a green note says Kirk Darren is a pseudonym too. The Reddington guide's author is Andrew <b>Darle</b>, close to Darren. Low confidence, but if Kirk Darren is another of Mary's names, the guide or its map may be hers.</p>`),
    C("x-eight", "Eight of everything", "weak", ["Sanctum"], ["P131", "P132", "P047", "P153"], ["sanctumkeys", "redletters", "rubycrown"],
      `<p>Eight Sanctum keys and doors, eight realms and map pins, eight red envelopes, eight sheet-music pages, eight clocks, and eight rubies in the crown (two resurfaced). The rubies are the odd one out: if each realm or door ties to a ruby, the two that resurfaced may match two doors.</p>`),
    C("x-westwing", "Her Ladyship's portrait for the West Wing", "weak", ["Darkroom", "Drawing Room"], ["P049", "P050", "P120"], ["darkroom", "portraits", "v-leaves"],
      `<p>H.S. (Herbert Sinclair) wanted another print of "her Ladyship" for the West Wing; your Room 46 run was "West Wing Favored"; the latest vision talks about secret portraits and a woman painting in a hidden room. The West Wing is where to look for the portraits.</p>`),
    C("x-hammer", "A Sledge Hammer has been in your hands before", "medium", ["Foundation"], ["P007", "P166"], ["wall", "t-hammer", "s-inv"],
      `<p>Your Day 4 blueprint (P007) lists a <b>Sledge Hammer</b> in the inventory, from the Toolshed era. You suspect the dark wall needs a special hammer. So hammers do exist in your item pool; next time one turns up, bring it down to the Foundation basement.</p>`)
  );

  // ---- puzzle tables -------------------------------------------------------------------------
  const riddle = ["The first key found here on the furthest rank,", "The second locked tight in the vault of a bank,", "The third is high up, among all the clocks,", "And the fourth down below, beneath all the docks.", "The fifth key is held by a king on his throne,", "The sixth in a station, left by one of your own,", "The seventh is major if you draft it quite late,", "And the last key is waiting, behind the last door of eight."];
  const keys = [
    { n: "I", lead: "Room 46 (furthest rank)", got: "Day 30", door: "Opened", sigil: "No", ev: "P131–P134", st: "solved" },
    { n: "II", lead: "Vault", got: "No", door: "No", sigil: "No", ev: "P132", st: "open" },
    { n: "III", lead: "Clock Tower", got: "Day 32", door: "Not confirmed", sigil: "No", ev: "P153–P160", st: "active" },
    { n: "IV", lead: "Beneath all docks: Reservoir / submerged stairs (hypothesis)", got: "No", door: "No", sigil: "No", ev: "P132, P144", st: "open" },
    { n: "V", lead: "King on his throne: unknown", got: "No", door: "No", sigil: "No", ev: "P132", st: "open" },
    { n: "VI", lead: "Station, one of your own: flooded station (hypothesis)", got: "No", door: "No", sigil: "No", ev: "P132, P144", st: "open" },
    { n: "VII", lead: "Music Room, drafted late / high rank", got: "Day 31", door: "Opened", sigil: "No", ev: "P132", st: "solved" },
    { n: "VIII", lead: "Behind the last door of eight: unknown", got: "No", door: "No", sigil: "No", ev: "P132", st: "open" }
  ];
  const clockNotes = [
    ["Blue", "Each clock should be set to a different time.", "P153"],
    ["Blue", "Five clocks should end on the hour.", "P154"],
    ["Red, printed", "Set this clock to a time containing all different numbers.", "P155"],
    ["Blue", "This clock's neighbours should both contain a 7.", "P156"],
    ["Red, printed", "This clock should not be set on the hour.", "P157"],
    ["Blue", "No clock should contain 1, 2, 3 or 4.", "P158"],
    ["Blue", "This clock should contain the same three numbers of another clock in reverse order.", "P159"],
    ["Red, handwritten", "Clocks are positioned so that their times go up in ascending order.", "P160"]
  ];
  const clockWin = ["5:00", "5:08", "5:57", "6:00", "7:00", "8:00", "8:05", "9:00"];
  const clockFail = ["9:00", "8:00", "7:55", "7:05", "7:00", "6:00", "5:57", "5:00"];
  const maths = [
    ["2+5", 7, 7, 7, 7], ["4+9", 13, 13, 13, 13], ["7−3", 4, 2, 4, 4], ["9−8", 1, 1, 1, 1], ["2×2", 4, 0, 4, 4], ["3×4", 12, 1, 12, 12],
    ["6+1+3", 10, 10, 9, 10], ["6+1−3", 4, 9, 4, 4], ["6−1−3", 2, 2, 2, 3], ["(6+1)×3", 21, 4, 18, 21], ["6×1×3", 18, 4, 18, 24], ["(6−1)×3", 15, 4, 16, 15]
  ];
  const music = [
    { p: 1, photo: "P098", bold: "FIRST", ok: true, lines: ["Find here within these <b>first</b> words sung", "The key you seek in major tongue,", "But half the sheets are missing from", "The four you hold, the rest … (blurred)", "(blurred)"] },
    { p: 2, photo: "P099", bold: "WORDS", ok: true, lines: ["Among this scattered symphony", "A message hidden beneath the keys,", "In bold <b>words</b> sung by you and me", "A fractured note, an urgent plea,", "In bold words sung, I do repeat … (blurred)"] },
    { p: 3, photo: "P100", bold: "YOU?", ok: false, lines: ["The ones of you who oft assume", "That you alone can solve this tune,", "Are likely going to get your due", "And all the … that will ensue, (blurred)", "While … with this simple clue (blurred)"] },
    { p: 4, photo: "P101", bold: "DO?", ok: false, lines: ["White pages lined with melodies", "Do hide the words we've come to seek", "And from our choice among all these,", "We write down one that seems to be … (blurred)", "(blurred)"] },
    { p: 5, photo: "P060", bold: "?", ok: false, lines: ["Trees found inside will never shade,", "The gems that shine in night and rain,", "The clue you hold can not be paid", "With gems nor coin, so toss away, (blurred)", "Those … you find … worth … trade (blurred)"] },
    { p: 6, photo: null, bold: "", ok: false, lines: [] },
    { p: 7, photo: null, bold: "", ok: false, lines: [] },
    { p: 8, photo: "P082", bold: "MESSAGE", ok: true, lines: ["Stones cut by hand, and letters wrought", "Do spell our secrets carved from thought,", "A <b>message</b> read is often lost", "Among the bold words, spoken soft,", "The note is read, the letter is not … (blurred)"] }
  ];
  const safes = [
    ["Office", "0303", "Opened by guess Day 30; Red Letter VIII dated March 3", "solved"],
    ["Apple Orchard gate", "1128", "Recorded from the Darkroom; derivation not recovered", "solved"],
    ["Shelter time-lock", "1 PM", "11 AM, 3 PM, 2 PM reportedly failed", "solved"],
    ["Conference Room", "9083?", "A red note claims it; not verified, maybe a deception", "open"],
    ["Office (failed tries)", "0608, 0503, 0305, 1918, 9083, 0110, 1224, 0302, 6789", "Reported failed in an earlier recap", "record"]
  ];
  const underground = [
    { n: 1, name: "Foundation Elevator", x: 59.5, y: 31, st: "solved", note: "Basement Key unlocked the basement door (Day 29). Leads to the Foundation basement, which you reached on Day 32; it holds the dark brick wall." },
    { n: 2, name: "Concealed Entrance", x: 52.5, y: 42.5, st: "open", note: "On the basement's west wall. See P126." },
    { n: 3, name: "Cliffside Exit", x: 64, y: 78, st: "open", note: "Still obstructed. Look for an independent route." },
    { n: 4, name: "Mine Cart", x: 25.5, y: 43.5, st: "solved", note: "Cleared Day 30." },
    { n: 5, name: "Fountain Entrance", x: 54.5, y: 66.5, st: "solved", note: "Fountain drained; Basement Key unlocked it (Day 29)." },
    { n: 6, name: "Tomb Entrance", x: 0, y: 0, st: "solved", note: "Opened Day 32 via the statue route; leads to the Reservoir / Gear network. Not shown on this crop of the map." },
    { n: 7, name: "Torch Chamber", x: 13.5, y: 62.5, st: "record", note: "Near the excavation tunnel annotation (round room, west)." },
    { n: 8, name: "Rotating Gear", x: 25.5, y: 28.5, st: "active", note: "Left concealed room reached (Log 608); right room unconfirmed; upper level reached Day 32 through the red door; four-character lock unsolved." },
    { n: 9, name: "To North Lever", x: 15, y: 16.5, st: "solved", note: "Pulled Day 29: the north route to the Antechamber and Room 46." },
    { n: "R", name: "Reservoir", x: 36, y: 52, st: "active", note: "Docks south and north. 14 flooded, 13 dock (boat crossed Day 29), 6 entry (untested), 0 drained (untested). Old station flooded beneath (Log 228)." },
    { n: "C", name: "Catacombs", x: 6, y: 39, st: "record", note: "Connect to the western tunnel on the map." },
    { n: "B", name: "Basement", x: 62.5, y: 43.5, st: "solved", note: "Foundation basement. The Tomb does NOT link here (your correction)." }
  ];
  const people = [
    ["Simon P. Jones", "Player character, heir to Mt. Holly. Father's envelope P026; Swim Bird borrower P084; Herbert's letters P121–P123 / P161–P164."],
    ["Herbert S. Sinclair", "Baron, estate owner, great-uncle / uncle in the letters; leaves the estate to Simon; his final project was joyful (father's letter). Regrets family obligations."],
    ["Mary Jones / Marion Marigold", "Confirmed pen name: the paper (P039) says Mary used Marigold to avoid the Sinclair political associations; niece and closest living relation of the Baron. Missing-person article P045. Author / illustrator of Swim Bird."],
    ["Samantha Hayes", "Diplomatic passport P149, Ariesian, Fenn Aries. Portrait looks identical to Mary's in P045. Alias theory: strong visual evidence, not confirmed in text."],
    ["Courtney", "Letter from the Shelter (P095–P097); calls Mary her cousin and the recipient uncle. Suspects a clandestine crossing and a link to the crown."],
    ["Simon's father", "Two-page letter P024–P025: almost seven years since the summer trips; Herbert planned the adventure."],
    ["Anne Babbage", "House manager; Denny's termination P008; Mrs. Babbage rebukes Christoph P004; heard the groundskeeper's statue proposal P058. Borrowed Swim Bird Apr 1 '86."],
    ["Christoph", "Driver; the car and driver absent a third time in a month, P004."],
    ["Bridgette", "Fruit order P005, book-search note P034."],
    ["Denny Revane", "Dismissed groundskeeper; return all mail P027; journal context P052–P059."],
    ["Kimberly Thompson", "SYNKA Labs technician, helps Moore on turbine tests; packing slip P023; couldn't find the lab P016."],
    ["Moore", "Turbine tests (P016)."],
    ["Lord Evanson", "Hunt mentioned in the letter to Sinclair P010."],
    ["Caleb Manning", "Author of History of Orindia; detained with publisher Phillip White P041. Not proven to be the classroom Caleb."],
    ["Phillip White", "Publisher, detained with Manning; Ruffington Press statement and paper P041–P044."],
    ["Kirk Darren", "Green note says it's a pseudonym (P137); real identity unknown."],
    ["X", "Signed Red Letter VIII; blackmail operation; claimed the envelopes were returned and no copies kept."],
    ["Orinda / Rynna", "Cloister statue and proposed gardening paragon replacement; Rynna depicted in the Chapel (P058–P059). The name Orinda Aries is also tied to the Ruby Crown (P047)."],
    ["Alzara", "Fortune-teller; visions on the Casebook (filter Vision)."],
    ["Mrs Peterson, Det. Bon Margle", "Swim Bird borrowers (ledger below)."]
  ];
  const timeline = [
    ["about 1915", "Start of the near-three-year excavation", "P125 (inferred)"],
    ["3.1.1917", "Reservoir filled; old station submerged", "P144"],
    ["5.3.1918", "Foreman plans to close the tunnels in June", "P125"],
    ["1/12/54", "Samantha Hayes's birth date as printed", "P149"],
    ["1/10/84", "Diplomatic passport issued; expires 1/10/94", "P149"],
    ["22 Aug 1985", "Marigold wins the Herald Literary Honor for Swim Bird, her second medal", "P039"],
    ["11 Nov 1986", "Manning and White detained by the Red Guard as persons of interest in the Trinsdale bombing; authorities suspect the RLCF", "P041"],
    ["November 1986", "Publisher denies rumours, 'unfortunate happenstance'; Marigold drops the publisher (check the exact date on P043)", "P042–P044"],
    ["22 Feb 1987", "Mary Jones's disappearance reported: last seen about 3:45 PM Friday boarding a carriage after a late visit to the Hundred Bells Tea Room in Trinsdale; the driver can't be found", "P045 (left edge cropped)"],
    ["2 September (1987 inferred)", "Reddington Herald: royal museum heist; Ruby Crown of Orinda Aries rumoured stolen; political motive suggested", "P046–P047"],
    ["September, seven months after", "Courtney's acquaintance claims Herbert helped Mary across the red border to the southern seafront", "P095–P097 (hearsay)"],
    ["3 March (year unclear)", "Red Letter VIII signed X: blackmail claims", "P127–P130"],
    ["19 Nov 1993", "Simon P. Jones's latest Swim Bird checkout", "P084"],
    ["1993 (inferred)", "Your exploration of the estate", "P084"]
  ];
  const ledger = [["Jul 2 '85", "Herbert S. Sinclair"], ["Jul 12 '85", "Mrs Peterson"], ["Nov 1 '85", "Mrs Peterson (faint)"], ["Dec 24 '85", "Simon (childlike handwriting)"], ["Jan 26 '86", "Mrs Peterson"], ["Apr 1 '86", "Anne Babbage"], ["Mar 2 '87", "Det. Bon Margle (uncertain reading)"], ["Nov 19 '93", "Simon P. Jones"]];
  const quotes = {
    early: ["Missing lever there too", "traded another item for a silver keys, got to hall of mirror but no more ressources", "What do you think I should focus on next day? Specifically drafting strategies etc", "Ran out of steps", "How do you rate my progress", "What are all of my found floorplans", "What permanent additions have I unlocked ? Also I meant floorplans not rooms"],
    day32: ["Woah what the hell is this", "It's the top access of the gear room", "Solved a puzzle, allowance up", "13: dock level, 6 entry level, 0 full drain, I suspect there's something with the entry level", "Still top level of gear, anything that could fit?", "No second O for moon", "Nope, what should I aim for next?", "there is a BIG thing that tells you what to look for for safe codes what", "My friend said the room drawings help with safes", "Car coal for example", "It's cart T, spotted this in pool room in E3", "Classroom E1 deer then door key 10", "Well it's the badge with the number ten on it", "Where were the other keys already?", "Also I'm in the new clock room, can't find the key", "Itscstopped at 2:30 PM, missing a gear I think", "I'm too late it just hit 3 pm", "Any way to time skip?", "Ez pz, give me the order to put them in so that times aren't messed up", "Looks like it didn't do anything here", "Got the sanctum key, I'd like to check out the basement now", "I think there's a second basement access", "What was the statue order we had found?", "I suspect I need to interact with the statues in a given order but I can't interact with them", "Got in, I'm disappointed it doesn't link to the foundation or the basement", "No it linked to the water and gear area, not the basement from the foundation", "Moving the boxes in the foundation", "Got the access via the foundation, also found this wall which is probably breakable with a special hammer"]
  };
  const priorities = [
    "Reservoir levels 6 and 0: tell the dock lead from the station lead; try when pump and power are available.",
    "Use Key III and inspect the Sanctum doors; compare the passport sigil to the mechanisms; read History of Orindia.",
    "Collect drawing pairs with coordinates and badges; look for the missing-letter message instead of guessing safe codes.",
    "Fourth blue flame and other permanent upgrades; the Vault and king clues when available.",
    "Inspect the wall with a suitable tool if you get one; the upper gear combination and the cliffside exit stay open.",
    "Compare portraits and chairs, the Drawing Room and hidden art spaces; keep Alzara's vision without assuming an answer."
  ];
  const journal = [
    { d: "1–4", t: "Learning the estate", p: ["P001", "P002", "P003", "P004", "P005", "P006", "P007"], b: "Days 1–3: first layouts. Initial rooms: Bedroom, Corridor, Entrance Hall, Guest Bedroom, Nook, Observatory, Parlor, Security. By Day 2 many utility / hall / food rooms; Day 3 added Closet and Coat Check. Day 4: Mrs. Babbage rebukes Christoph; fruit order to Bridgette; Christmas photo." },
    { d: "5", t: "The house is a machine", p: ["P008", "P009", "P010", "P011", "P012", "P013", "P014", "P015", "P016", "P017", "P018", "P019", "P020", "P021", "P022", "P023", "P024", "P025", "P026", "P027", "P028"], b: "Denny Revane fired; orchard gate locked; letter to Sinclair; Laboratory boards and a machine needing Boiler power; Kimberly Thompson of SYNKA Labs; red west-wing note; The Red Prince; drafting pool rules; SYNKA packing slip; father's letter and envelope; Utility fusebox. First exterior gas valve lit (spot not rechecked)." },
    { d: "6–7", t: "Antechamber and books", p: ["P029", "P030", "P031", "P032", "P033", "P034", "P035", "P036", "P037", "P038"], b: "Day 6 layout. Day 7: Billiard and Antechamber notes; Greenhouse lever broken again; Bridgette's book list; Library request form; airplane and floorplan drawings; layout and inventory." },
    { d: "8", t: "Archives and Darkroom", p: ["P039", "P040", "P041", "P042", "P043", "P044", "P045", "P046", "P047", "P048", "P049", "P050", "P051"], b: "Newspapers: Marigold's award, Manning and White detained, Ruffington Press, Mary Jones missing, Royal Museum heist. Darkroom: orchard image, H.S. print request, portrait. Apple Orchard code 1128 from the Darkroom (deduction not preserved)." },
    { d: "9", t: "Grounds, orchard, childhood", p: ["P052", "P053", "P054", "P055", "P056", "P057", "P058", "P059", "P060", "P061", "P062", "P063", "P064", "P065", "P066"], b: "Groundskeeper journal (green rooms, soil survey, smudge pots, gas valve, Cloister Orinda / Rynna). Apple Orchard unlocked; valve lit. Sheet music p5. Childhood journal and Simon letter. Results in the notes: 22 rooms, rank 7, 76 steps, 4 items, 0 new (the P066 photo says 25 / 7 / 75 / 6 / 4)." },
    { d: "10", t: "Floorplan collection", p: ["P067"], b: "54 rooms in the inventory incl. 4 outer rooms. Permanent: West Gate Path, Apple Orchard; Storeroom upgraded to 3 gems; allowance 2 coins; valves." },
    { d: "11", t: "Hydraulic system", p: ["P068", "P069", "P070", "P071", "P072", "P073", "P074", "P075", "P076", "P077", "P078"], b: "EPCW Pump manual, borrower list, levels, controls, pump, tank switch, quick start; Boiler Room configurations. You worked out Boiler power before Room 46." },
    { d: "12–15", t: "Music, maps, books", p: ["P079", "P080", "P081", "P082", "P083", "P084", "P085", "P086", "P087"], b: "Day 12: Swim Bird requested; treasure map (westmost rank 5); Trading Post layout. Day 13: sheet music p8, carved stone E, Swim Bird ledger, Toolshed layout. Day 14 layout. Day 15: Reddington map (book text not recovered)." },
    { d: "15–28", t: "Long exploration (partial chronology)", p: ["P088", "P089", "P090", "P091", "P092", "P093", "P094", "P095", "P096", "P097", "P098", "P099", "P100", "P101", "P102", "P103", "P104", "P105", "P106", "P107", "P108", "P109", "P110", "P111", "P112", "P113", "P114", "P115", "P116", "P117", "P118"], b: "Layouts and inventories; Shelter correspondence; Courtney letter; sheet music 1–4 and 8 again; powered machinery; lever; Great Hall plan. Shelter safe opened at 1 PM (around Day 19). Pool drained (coins); Fountain drained, locked basement entrance found; Secret Garden and silver keys don't fit it. Resource shortages, Hall of Mirrors after trading for silver keys, out of steps. Stars 12 on Day 27. Underground statue, map legend and chambers (Days 28–29). Foundation placed (B6)." },
    { d: "29", t: "Room 46: first completion", p: ["P119", "P120", "P121", "P122", "P123"], b: "Secret Garden Key on the locked side door; west Antechamber door; Basement Key; Foundation elevator door and Fountain entrance unlocked; Boiler and Pump powered; Reservoir to 13; boat; Rotating Gear; North Lever; Room 46. Results and Herbert's letter." },
    { d: "30", t: "Post-completion investigation", p: ["P124", "P125", "P126", "P127", "P128", "P129", "P130", "P131", "P132", "P133", "P134"], b: "Gift Shop (Office + Conference Room gave 40, bought likely the trunks). East Antechamber via the Great Hall. Sanctum Key I, first Sanctum door, sigil mechanism, riddle and realm map. Mine cart cleared (not the cliffside exit). Gear left room, shortcut, Log 608, map; red door noticed. Office safe 0303 → Red Letter VIII. Mechanarium floorplan. Busts 505953 and 43; four bust places, one missing Marigold; Chamber of Mirrors. Engraved T stone." },
    { d: "31", t: "Second key and treasure", p: ["P135", "P136", "P137", "P138", "P139"], b: "Music Room drafted late / high: Key VII, its door opened (2/8). Casino raised 110; bought a pool room item (ambiguous). Three chests in the Pool. Broken Lever in the Locker Room. Treasure at E5 (coins, gems). Investigator's notes, Kirk Darren note, maths worksheet, layout. History of Orindia requested." },
    { d: "32", t: "Underground and clock breakthroughs", p: ["P140", "P141", "P142", "P143", "P144", "P145", "P146", "P147", "P148", "P149", "P150", "P151", "P152", "P153", "P154", "P155", "P156", "P157", "P158", "P159", "P160", "P161", "P162", "P163", "P164", "P165", "P166"], b: "Schoolhouse valve: 3/4 flames. Colour worksheets. Power routed, red door, upper Rotating Gear; Allowance Token. Log 228. Reservoir levels. Gear lock unsolved. Drawings and safes: CAR / CART = T. Maths worksheets solved. Passport, SACRED poem, swan. Clock Tower solved: Key III (3/8). Tomb opened, Herbert's letter. Foundation boxes, Hundred Bells card, basement access, dark brick wall. Latest Alzara vision. The day was not ended in the recorded material." }
  ];
  const titles = { P065: "Day 9 final layout", P066: "Day 9 results screen", P067: "Day 10 final layout" };
  return { roomColor, layouts, places, entries, riddle, keys, clockNotes, clockWin, clockFail, maths, music, safes, underground, people, timeline, ledger, quotes, priorities, journal, titles };
})();
