/* Editable graphic design portfolio. Every tile is an original sample built
 * with HTML/CSS/SVG (no stock photos). To add a piece: copy an entry, give it
 * a title/category/blurb and a new `artHtml` composition. The Graphic Design
 * page filters, the detail dialog, and the home featured strip all read this.
 * `featured: true` pieces appear on the home page. */
export const graphicProjects = [
  {
    id: 'velmora-identity',
    title: 'VELMORA — Fashion Brand Identity',
    category: 'Branding',
    subtitle: 'Premium fashion label · Identity & lookbook direction',
    year: '2026 · Sample concept',
    blurb:
      'A fictional quiet-luxury label. The identity leans on restraint: a hairline monogram, wide letterspacing and photography doing the talking. The full concept includes the wordmark, monogram, tags, tissue print and lookbook template.',
    deliverables: ['Wordmark & monogram', 'Colour & type system', 'Hang tags & packaging', 'Lookbook template'],
    featured: true,
    artHtml: `<div style="height:100%;background:#16130F;color:#F3EFE6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:13px;padding:24px;text-align:center">
      <div style="width:80px;height:80px;border:1.5px solid #C9A86A;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:Georgia,serif;font-size:42px;color:#C9A86A">V</div>
      <div style="font-family:Georgia,serif;font-size:clamp(20px,2.6vw,30px);letter-spacing:.42em;margin-left:.42em">VELMORA</div>
      <div style="font-size:10px;letter-spacing:.34em;color:#C9A86A">PARIS — TOKYO — EVERYWHERE QUIET</div>
      <div style="width:44px;height:1px;background:#C9A86A"></div>
      <div style="font-family:Georgia,serif;font-style:italic;font-size:13px;color:#B9B0A0">clothes that whisper</div>
    </div>`,
  },
  {
    id: 'pulse-fest-poster',
    title: 'PULSE FEST ’26 — Event Poster',
    category: 'Poster Design',
    subtitle: 'Music festival · Poster & street campaign',
    year: '2026 · Sample concept',
    blurb:
      'A poster built to be read at speed from across a street: stacked display type, a sun-struck yellow field and one electric-blue exclamation. The full concept extends to wristbands, stage scrims and a ticket landing page.',
    deliverables: ['Key poster (A2/A3 + 6-sheet)', 'Stage & wayfinding graphics', 'Social cut-downs', 'Wristband artwork'],
    featured: true,
    artHtml: `<div style="height:100%;background:#FFD21F;color:#171512;padding:22px 20px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden">
      <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;letter-spacing:.18em"><span>AUG 14–16</span><span>3 DAYS · 4 STAGES</span></div>
      <div>
        <div style="font-family:Archivo,sans-serif;font-weight:800;font-size:clamp(42px,5.5vw,68px);line-height:.95;letter-spacing:-.01em">PULSE</div>
        <div style="font-family:Archivo,sans-serif;font-weight:800;font-size:clamp(42px,5.5vw,68px);line-height:.95;color:#1D44C8">FEST<span style="color:#171512">’26</span></div>
      </div>
      <div style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap">
        <span style="background:#171512;color:#FFD21F;font-weight:700;font-size:11px;padding:6px 11px;letter-spacing:.12em;border-radius:6px">40+ ACTS</span>
        <span style="border:2px solid #171512;font-weight:700;font-size:11px;padding:5px 11px;letter-spacing:.12em;border-radius:6px">LINE-UP INSIDE →</span>
      </div>
    </div>`,
  },
  {
    id: 'masa-branding',
    title: 'MASA — Restaurant Branding',
    category: 'Branding',
    subtitle: 'Wood-fired kitchen · Identity & menus',
    year: '2026 · Sample concept',
    blurb:
      'A fictional twelve-seat restaurant built around one open flame. The mark is a bowl with rising steam, drawn in a single confident stroke; menus are printed on stock that darkens, happily, with use.',
    deliverables: ['Logo & steam mark', 'Menu boards & printed menus', 'Signage direction', 'Staff apron print'],
    featured: false,
    artHtml: `<div style="height:100%;background:#26221D;color:#F5EFE4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:20px;text-align:center">
      <svg width="88" height="60" viewBox="0 0 92 64" fill="none" aria-hidden="true"><path d="M28 20c-4-6 4-7 0-13M46 20c-4-6 4-7 0-13M64 20c-4-6 4-7 0-13" stroke="#E2642F" stroke-width="3" stroke-linecap="round"/><path d="M8 28h76c0 16-13 28-38 28S8 44 8 28Z" fill="#F5EFE4"/><rect x="22" y="58" width="48" height="4" rx="2" fill="#E2642F"/></svg>
      <div style="font-family:Georgia,serif;font-size:34px;letter-spacing:.3em;margin-left:.3em">MASA</div>
      <div style="font-size:10px;letter-spacing:.3em;color:#CBBFA9">WOOD-FIRED KITCHEN · EST. 2026</div>
    </div>`,
  },
  {
    id: 'drift-social',
    title: 'DRIFT — Social Media Campaign',
    category: 'Social Media',
    subtitle: 'City escapes brand · Launch campaign',
    year: '2026 · Sample concept',
    blurb:
      'A fictional weekend-escape service launching with a three-post rhythm: hook, hideaway, hand-off. Big cropped type, one calm colour field per post, and a consistent sticker that followers start to recognise.',
    deliverables: ['9-post launch grid', 'Story stickers & prompts', 'Reels covers', 'Campaign do/don’t guide'],
    featured: true,
    artHtml: `<div style="height:100%;background:#ECE9E0;display:flex;align-items:center;justify-content:center;gap:12px;padding:20px;overflow:hidden">
      <div style="width:31%;max-width:150px;aspect-ratio:4/5;background:#171D20;color:#fff;padding:12px;transform:rotate(-2deg);border-radius:10px;display:flex;flex-direction:column;justify-content:space-between">
        <span style="font-size:9px;letter-spacing:.2em">@DRIFT.CITY</span>
        <span style="font-family:Archivo,sans-serif;font-weight:800;font-size:clamp(14px,1.8vw,21px);line-height:1.08">YOUR<br>WEEKEND,<br>UPGRADED.</span>
      </div>
      <div style="width:31%;max-width:150px;aspect-ratio:4/5;background:#F5B4D0;color:#171D20;padding:12px;transform:rotate(1.5deg);border-radius:10px;display:flex;flex-direction:column;justify-content:space-between">
        <span style="font-size:9px;letter-spacing:.2em">HIDEAWAY No. 04</span>
        <span style="font-family:Archivo,sans-serif;font-weight:800;font-size:clamp(14px,1.8vw,21px);line-height:1.08">90 MIN<br>FROM<br>THE CITY.</span>
      </div>
      <div style="width:31%;max-width:150px;aspect-ratio:4/5;background:#3A4148;color:#fff;padding:12px;transform:rotate(-1.5deg);border-radius:10px;display:flex;flex-direction:column;justify-content:space-between">
        <span style="font-size:9px;letter-spacing:.2em;color:#F5B4D0">BOOK IN 2 TAPS</span>
        <span style="font-family:Archivo,sans-serif;font-weight:800;font-size:clamp(14px,1.8vw,21px);line-height:1.08">LEAVE<br>FRIDAY<br>AT FIVE.</span>
      </div>
    </div>`,
  },
  {
    id: 'kophi-packaging',
    title: 'KOPHĪ — Coffee Packaging',
    category: 'Packaging Design',
    subtitle: 'Specialty roasters · Bag & label system',
    year: '2026 · Sample concept',
    blurb:
      'For a fictional roastery that prints the roast date like a birthday. Matte bags, a cream label carrying origin and tasting notes, and a colour chip per origin so the shelf reads like a spectrum.',
    deliverables: ['Bag structure & label', 'Origin colour system', 'Tasting-note cards', 'Shelf-ready range'],
    featured: true,
    artHtml: `<div style="height:100%;background:#E9DFCD;display:flex;align-items:center;justify-content:center;padding:18px">
      <div style="width:min(58%,180px);height:92%;background:#2B2118;position:relative;box-shadow:10px 12px 0 rgba(23,29,32,.8);border-radius:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;padding:14px;text-align:center">
        <div style="position:absolute;top:0;left:0;right:0;height:13%;background:#3D2F22;border-bottom:2px dashed #CBB894;border-radius:6px 6px 0 0"></div>
        <div style="background:#F7F1E6;padding:12px 10px;width:86%;margin-top:12%;border-radius:4px">
          <div style="font-family:Archivo,sans-serif;font-weight:800;font-size:19px;letter-spacing:.05em;color:#2B2118">KOPHĪ</div>
          <div style="font-size:9px;letter-spacing:.24em;color:#8A6B4A;margin:4px 0 8px">ETHIOPIA · GUJI</div>
          <div style="height:1px;background:#D8C8A8;margin:0 8px 8px"></div>
          <div style="font-size:9px;color:#5B4A36;line-height:1.5">apricot · bergamot · honey<br>roasted tuesday</div>
        </div>
        <div style="font-size:8px;letter-spacing:.3em;color:#CBB894">SMALL LOT — 250G</div>
      </div>
    </div>`,
  },
  {
    id: 'type-is-poster',
    title: 'TYPE IS — Typography Poster',
    category: 'Typography',
    subtitle: 'Studio poster series · Self-published',
    year: '2026 · Sample concept',
    blurb:
      'From our own wall: a poster arguing that type is what words wear. Set loud in the studio face, whispered in a serif italic, and finished with the humble specimen line every designer secretly loves.',
    deliverables: ['A2 studio poster', 'Type specimen card', 'Social crop versions'],
    featured: false,
    artHtml: `<div style="height:100%;background:#FFFFFF;color:#171D20;padding:24px;display:flex;flex-direction:column;justify-content:center;gap:4px">
      <div style="font-family:Georgia,serif;font-style:italic;font-size:clamp(19px,2.4vw,28px)">Type</div>
      <div style="font-family:Archivo,sans-serif;font-weight:800;font-size:clamp(48px,7vw,88px);line-height:.9;letter-spacing:-.02em">IS<span style="color:#E95B9D">.</span></div>
      <div style="font-family:Georgia,serif;font-size:clamp(15px,2vw,22px)">what words <em>wear</em> to the party.</div>
      <div style="margin-top:14px;font-size:10px;letter-spacing:.22em;color:#8A9199">AaBbCcDdEe — SPECIMEN No.1 — CALLOWAY INK</div>
    </div>`,
  },
  {
    id: 'fieldnotes-editorial',
    title: 'FIELDNOTES — Magazine Cover',
    category: 'Editorial Design',
    subtitle: 'Outdoor journal · Cover & feature opener',
    year: '2026 · Sample concept',
    blurb:
      'A fictional quarterly for slow weekends outside. The cover system uses a big serif masthead, honest cover lines and film-style frames; inside, features pair generous margins with hand-drawn route maps.',
    deliverables: ['Cover design system', 'Feature templates', 'Route-map illustrations', 'Contents pages'],
    featured: false,
    artHtml: `<div style="height:100%;background:#EEF3E6;color:#1E2B1A;padding:18px;display:flex;flex-direction:column">
      <div style="font-family:Georgia,serif;font-weight:700;font-size:clamp(21px,2.8vw,32px);letter-spacing:.05em;border-bottom:3px solid #1E2B1A;padding-bottom:8px">FIELDNOTES</div>
      <div style="font-family:Georgia,serif;font-size:clamp(21px,3vw,34px);line-height:1.08;margin:14px 0 8px">The quiet art<br>of <em>looking</em>.</div>
      <div style="font-size:11px;line-height:1.9;color:#3D5233">+ Night walks for beginners<br>+ How to read a hedgerow<br>+ Soup, cooked outside</div>
      <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end">
        <span style="font-size:10px;letter-spacing:.2em">ISSUE 07 · SPRING</span>
        <span style="display:block;width:52px;height:26px;background:repeating-linear-gradient(90deg,#1E2B1A 0 2px,#fff 2px 4px,#1E2B1A 4px 7px,#fff 7px 9px)"></span>
      </div>
    </div>`,
  },
  {
    id: 'petal-post-logo',
    title: 'PETAL & POST — Logo Design',
    category: 'Logo Design',
    subtitle: 'Florist × letter writer · Mark suite',
    year: '2026 · Sample concept',
    blurb:
      'A fictional florist that also writes strangers’ letters beautifully. The mark folds a stem into an envelope flap: one line for the flower shop, one for the post desk, stamped differently on each card.',
    deliverables: ['Primary & secondary marks', 'Stamp & sticker variants', 'Business cards', 'Shopfront sign mock-up'],
    featured: false,
    artHtml: `<div style="height:100%;background:#FDF3E7;color:#40231F;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:20px;text-align:center">
      <svg width="92" height="72" viewBox="0 0 96 76" fill="none" aria-hidden="true"><path d="M48 44V66" stroke="#C24A3A" stroke-width="3" stroke-linecap="round"/><path d="M48 44C36 40 30 30 32 18c12 2 18 12 16 26Z" fill="#E58A7C"/><path d="M48 44c12-4 18-14 16-26-12 2-18 12-16 26Z" fill="#C24A3A"/><path d="M14 66h68l-6-22H20L14 66Z" fill="none" stroke="#40231F" stroke-width="3" stroke-linejoin="round"/><path d="M20 44l28 16 28-16" stroke="#40231F" stroke-width="3" stroke-linejoin="round"/></svg>
      <div style="font-family:Georgia,serif;font-size:25px;letter-spacing:.13em">PETAL <span style="color:#C24A3A">&amp;</span> POST</div>
      <div style="font-size:10px;letter-spacing:.3em;color:#8A655C">FLOWERS · LETTERS · SMALL DELIGHTS</div>
    </div>`,
  },
];
