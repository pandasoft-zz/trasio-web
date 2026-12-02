// What each clip shows. A scenario: { about, run(page, cam), setup?(page),
// cleanup?(page), viewport?, signIn?, camera?, crop?, speed?, poster? (0..1),
// outWidth?, crf? }. With `camera: true` the clip is edited (edit.py): see the
// rules in docs/content.md. The app is the stage (test data, Czech UI).
// Keep a clip about 15–25 s long.
export const APP = 'https://trasio-stage.pandasoft.cz';

const wait = (page, ms) => page.waitForTimeout(ms);

/** Moves the pointer to the middle of a locator in small steps, then clicks. */
const mouseAt = new WeakMap();

export async function point(page, locator, { click = true, pause = 250 } = {}) {
  await locator.waitFor({ state: 'visible' });
  const box = await locator.boundingBox();
  const to = [box.x + box.width / 2, box.y + box.height / 2];
  // Like a hand: speeds up, slows down before the target (smootherstep),
  // longer for a longer way.
  const from = mouseAt.get(page) ?? [to[0] - 120, to[1] + 80];
  const way = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const ms = Math.min(850, 280 + way * 0.5);
  const steps = Math.max(8, Math.round(ms / 16));
  for (let i = 1; i <= steps; i++) {
    const x = i / steps;
    const e = x * x * x * (x * (6 * x - 15) + 10);
    await page.mouse.move(from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e);
    await wait(page, ms / steps);
  }
  mouseAt.set(page, to);
  await wait(page, pause);
  if (click) await page.mouse.click(...to);
}

/** Types like a person. */
async function type(page, locator, text) {
  await point(page, locator);
  await locator.pressSequentially(text, { delay: 70 });
}

/** A date some days ahead, as YYYY-MM-DD, on the given weekday (6 = Saturday). */
function nextDay(weekday = 6) {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  while (d.getDay() !== weekday) d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** Hides the places layer, so the map shows the route clearly. */
async function placesOff(page) {
  const sw = page.getByTestId('map-poi-switch');
  if (await sw.isVisible().catch(() => false)) {
    if ((await sw.getAttribute('aria-checked')) !== 'false') await sw.click();
  }
}

const BABI_LOM = { to: '49.3051312,16.5761456', toLabel: 'rozhledna Babí lom' };

export const scenarios = {
  journeys: {
    about: 'Journey from Brno to the Babí lom tower: walking at the end, results on the map',
    camera: true,
    async setup(page) {
      const q = new URLSearchParams({ ...BABI_LOM, date: nextDay(6), time: '08:00' });
      await page.goto(`${APP}/connections?${q}`);
      await page.getByTestId('connections-from').waitFor();
      await wait(page, 2500);
      await placesOff(page);
      await page.getByRole('button', { name: 'Sbalit filtr' }).click().catch(() => {});
      // The hint "Odkud i Kam jsou vyplněné" covers the map.
      await page.addStyleTag({ content: '[data-testid=connections-map-chip]{display:none!important}' });
      await wait(page, 800);
    },
    async run(page, cam) {
      // Wide, then close to the form: from Brno, to the tower, Saturday.
      await wait(page, 1000);
      await cam.focus(page.getByTestId('connections-form'), { zoom: 2 });
      await wait(page, 1600);
      await type(page, page.getByTestId('connections-from'), 'Brno, hlavní');
      const first = page.locator('[data-testid^="connections-from-suggestion-"]').first();
      await first.waitFor();
      await wait(page, 500);
      await point(page, first);
      await wait(page, 500);
      await point(page, page.getByTestId('connections-search'));
      cam.speed(8);
      await page.getByTestId('connections-journey-0').waitFor({ timeout: 20000 });
      cam.speed(1);
      // The results, then a journey: its walk to the tower on the map.
      await wait(page, 300);
      await cam.focus([216, 331, 452, 420], { zoom: 1.7 });
      await wait(page, 2200);
      cam.poster();
      await point(page, page.getByTestId('connections-journey-1'));
      await wait(page, 700);
      cam.wide();
      await wait(page, 3200);
    },
  },

  places: {
    about: 'Places: search, a place with its photo, links and "Spojení sem"',
    camera: true,
    async setup(page) {
      await page.goto(`${APP}/places`);
      await page.getByTestId('places-page').waitFor();
      await wait(page, 2500);
    },
    async run(page, cam) {
      await wait(page, 900);
      await cam.focus([244, 70, 520, 200], { zoom: 2 });
      await wait(page, 1500);
      await type(page, page.locator('input[type=search], input[placeholder*="Hledat"]').first(), 'Babí lom');
      await wait(page, 1500);
      await point(page, page.locator('button').filter({ hasText: 'rozhledna Babí lom' }).first());
      const panel = page.getByTestId('place-panel');
      await panel.waitFor();
      await wait(page, 300);
      // The place: name, type and facts, then links and places nearby.
      await cam.focus([748, 0, 452, 320], { zoom: 2 });
      await wait(page, 2300);
      cam.poster();
      await page.mouse.move(980, 420, { steps: 12 });
      await page.mouse.wheel(0, 500);
      await wait(page, 400);
      await cam.focus([748, 190, 452, 560], { zoom: 1.6 });
      await wait(page, 1800);
      await point(page, page.getByRole('button', { name: 'Spojení sem' }), { click: false });
      await wait(page, 1200);
      cam.wide();
      await wait(page, 2700);
    },
  },

  stops: {
    about: 'A stop on the map: click it, live departures with delays (record it in the day)',
    crop: { x: 216, y: 0, w: 720, h: 750 },
    async setup(page) {
      await page.goto(`${APP}/map?stop=${await stopId(page, 'Malinovského náměstí, Brno')}`);
      await page.getByRole('button', { name: 'Spojení sem' }).waitFor({ timeout: 20000 });
      await wait(page, 3000);
      await placesOff(page);
      await page.getByRole('button', { name: 'Sbalit filtr' }).click().catch(() => {});
      await page.keyboard.press('Escape');
      await page.locator('button[aria-label="Zavřít"], button[aria-label="Close"]').first().click().catch(() => {});
      await wait(page, 1500);
    },
    async run(page) {
      await wait(page, 800);
      await page.mouse.move(980, 560, { steps: 12 });
      await wait(page, 300);
      await page.mouse.move(790, 370, { steps: 20 });
      await wait(page, 350);
      await page.mouse.click(790, 370);
      await page.getByRole('button', { name: 'Spojení sem' }).waitFor();
      await wait(page, 3500);
      await page.mouse.move(440, 520, { steps: 12 });
      for (let i = 0; i < 2; i++) { await page.mouse.wheel(0, 120); await wait(page, 300); }
      await wait(page, 2500);
    },
  },

  itinerary: {
    about: 'Itinerary of a public trip, then the print dialog and the A4 pages',
    camera: true,
    viewport: { width: 1440, height: 900 },
    async setup(page) {
      await page.goto(`${APP}/itinerary?plan=deee7677-8add-49a6-847b-7b0a3ccdf94b`);
      await page.getByRole('button', { name: 'Tisk' }).first().waitFor();
      await wait(page, 4000);
      await page.evaluate(() => document.querySelectorAll('details.maplibregl-ctrl-attrib').forEach((d) => { d.open = false; d.classList.remove('maplibregl-compact-show'); }));
    },
    async run(page, cam) {
      // The day: transport there, then the route points.
      await wait(page, 1200);
      await cam.focus(page.locator('[data-testid^="plan-transport-"]').first(), { zoom: 1.8 });
      await wait(page, 2200);
      await cam.focus(page.locator('[data-testid^="itn-stage-"]').first(), { zoom: 1.8 });
      await wait(page, 2200);
      cam.poster();
      // Print: the button, the dialog, the template.
      await cam.focus(page.getByTestId('itn-print'), { zoom: 2.2, pad: 120 });
      await wait(page, 1500);
      await point(page, page.getByTestId('itn-print'));
      const dialog = page.getByRole('dialog');
      await dialog.waitFor();
      await wait(page, 300);
      await cam.focus(dialog, { pad: 16 });
      await wait(page, 1800);
      await point(page, page.getByText('Kapesní · A5'));
      await wait(page, 500);
      await point(page, page.getByText('Mapa a průběh · A4'));
      await wait(page, 400);
      await point(page, page.getByRole('button', { name: 'Vytvořit PDF' }));
      // The pages to print, close enough to read; the map loads fast forward.
      cam.speed(6);
      await page.getByTestId('itp-print').waitFor();
      await wait(page, 3000);
      cam.speed(1);
      await cam.focus([323, 90, 794, 500]);
      await wait(page, 2000);
      // Smooth scroll to the course of the day.
      const top = await page.getByTestId('itp-course-1').evaluate((el) => el.getBoundingClientRect().top + scrollY - 70);
      await page.evaluate((y) => scrollTo({ top: y, behavior: 'smooth' }), top);
      await wait(page, 2600);
      cam.wide();
      await wait(page, 2700);
    },
  },

  // --- signed in (node scripts/clips/sign-in.mjs first) ----------------------

  vehicles: {
    about: 'Live vehicles in Brno: turn the layer on, watch them move, open one',
    crop: { x: 330, y: 0, w: 760, h: 750 },
    signIn: true,
    async setup(page) {
      await page.goto(`${APP}/map?stop=${await stopId(page, 'Malinovského náměstí, Brno')}`);
      await page.getByRole('button', { name: 'Spojení sem' }).waitFor({ timeout: 20000 });
      await wait(page, 2500);
      await page.locator('button[aria-label="Zavřít"]').first().click().catch(() => {});
      await placesOff(page);
      await findMap(page);
      await wait(page, 1500);
    },
    async run(page) {
      await wait(page, 700);
      await point(page, page.getByTestId('map-vehicles-switch'));
      await wait(page, 3000);
      await point(page, page.getByRole('button', { name: 'Sbalit filtr' }));
      await page.mouse.move(700, 420, { steps: 15 });
      await wait(page, 5000);
      const v = await page.evaluate(() => {
        const m = window.__m;
        const c = m.project(m.getCenter());
        const fs = m.queryRenderedFeatures({ layers: ['live-vehicles-icon'] });
        let best = null;
        for (const f of fs) {
          const p = m.project(f.geometry.coordinates);
          const d = Math.hypot(p.x - c.x, p.y - c.y);
          if (!best || d < best.d) best = { x: p.x, y: p.y, d };
        }
        return best;
      });
      if (v) {
        const box = await page.locator('.maplibregl-canvas').boundingBox();
        await page.mouse.move(box.x + v.x, box.y + v.y, { steps: 18 });
        await wait(page, 300);
        await page.mouse.click(box.x + v.x, box.y + v.y);
      }
      await wait(page, 5000);
    },
  },

  planning: {
    about: 'A new trip near Babí lom: four points, the route along paths, a name by the wand',
    camera: true,
    signIn: true,
    viewport: { width: 1280, height: 820 },
    async setup(page) {
      await page.goto(`${APP}/map`);
      await page.getByRole('button', { name: 'Nový výlet' }).waitFor({ timeout: 20000 });
      await wait(page, 2500);
      await placesOff(page);
      await page.getByRole('button', { name: 'Nový výlet' }).click();
      await page.getByTestId('plan-panel').waitFor();
      await findMap(page);
      await page.evaluate(() => window.__m.fitBounds([[16.556, 49.274], [16.62, 49.316]], {
        padding: { left: 520, right: 160, top: 60, bottom: 230 }, duration: 0,
      }));
      await wait(page, 4000);
    },
    async run(page, cam) {
      const points = [[16.6095, 49.3092], [16.57615, 49.30513], [16.5779, 49.2928], [16.565, 49.2804]];
      const box = await page.locator('.maplibregl-canvas').boundingBox();
      const at = [];
      for (const ll of points) {
        const p = await page.evaluate((ll) => window.__m.project(ll), ll);
        at.push([box.x + p.x, box.y + p.y]);
      }
      // Close to the map where the route goes, click the points.
      await wait(page, 1000);
      const xs = at.map((p) => p[0]);
      const ys = at.map((p) => p[1]);
      await cam.focus([Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)], { zoom: 1.8, pad: 90 });
      await wait(page, 1600);
      for (const [x, y] of at) {
        await page.mouse.move(x, y, { steps: 24 });
        await wait(page, 250);
        await page.mouse.click(x, y);
        await wait(page, 1700);
      }
      cam.poster();
      // The points in the plan, then a name by the magic wand.
      await cam.focus(page.locator('[data-testid^="walk-segment-"]').first(), { zoom: 1.8 });
      await wait(page, 2000);
      await cam.focus([237, 40, 470, 90], { zoom: 2.2 });
      await wait(page, 1500);
      await point(page, page.getByTestId('plan-title-auto'));
      await wait(page, 1800);
      cam.wide();
      await wait(page, 2700);
    },
    async cleanup(page) {
      await page.getByTestId('plan-edit-cancel').click();
      await wait(page, 800);
      const discard = page.getByRole('button', { name: /Zahodit|Neukládat|Ano/ });
      if (await discard.count()) await discard.first().click();
    },
  },

  reschedule: {
    about: 'Reschedule a plan to Saturday: every connection searched again, one to check',
    camera: true,
    signIn: true,
    viewport: { width: 1440, height: 900 },
    async setup(page) {
      await openPlan(page, 'Pernštejn z Nedvědice');
      await wait(page, 2500);
    },
    async run(page, cam) {
      // The plan, then close to its head with the Termín button. Each
      // camera move takes 1-2 s: wait until it is done before acting.
      await wait(page, 1200);
      await cam.focus([230, 10, 480, 240], { zoom: 2.2 });
      await wait(page, 1700);
      await point(page, page.getByTestId('plan-reschedule'));
      const dialog = page.getByTestId('reschedule-dialog');
      await dialog.waitFor();
      await wait(page, 300);
      const db = await dialog.boundingBox();
      await cam.focus([db.x, db.y, db.width, 330], { zoom: 2 });
      await wait(page, 1500);
      await point(page, dialog.getByText('Sobota', { exact: true }));
      await wait(page, 500);
      await cam.focus(page.getByTestId('reschedule-search'), { zoom: 2, pad: 160 });
      await wait(page, 1000);
      await point(page, page.getByTestId('reschedule-search'));
      // The search: the plan's transport cards, fast forward.
      await cam.focus([230, 200, 480, 520], { zoom: 1.7 });
      await wait(page, 600);
      cam.speed(8);
      for (let i = 0; i < 60 && (await page.getByText('Hledám spoje').count()); i++) await wait(page, 250);
      cam.speed(1);
      // The result: all tags first, then close to the connection to check.
      await wait(page, 1400);
      const confirm = page.getByRole('button', { name: 'Potvrdit' }).first();
      const cb = await confirm.boundingBox();
      await cam.focus([230, cb.y - 230, 480, cb.height + 250], { zoom: 2 });
      await wait(page, 2100);
      await point(page, confirm);
      await wait(page, 1300);
      cam.wide();
      await wait(page, 2700);
    },
  },

  sharing: {
    about: 'Sharing a trip: visibility, hide start and end, a new link',
    camera: true,
    signIn: true,
    viewport: { width: 1440, height: 900 },
    async setup(page) {
      await openPlan(page, 'Pernštejn z Nedvědice');
      await wait(page, 2500);
    },
    async run(page, cam) {
      await wait(page, 1000);
      await cam.focus([230, 60, 480, 160], { zoom: 2 });
      await wait(page, 1600);
      await point(page, page.getByTestId('plan-tab-info'));
      await wait(page, 900);
      // Who sees the trip, and the switch that hides its start and end.
      const vis = await page.getByTestId('plan-visibility-private').boundingBox();
      const hide = await page.getByTestId('plan-hide-ends').boundingBox();
      await cam.focus([243, vis.y, 450, hide.y + hide.height - vis.y + 40], { zoom: 2 });
      await wait(page, 1800);
      await point(page, page.getByTestId('plan-hide-ends'));
      await wait(page, 1500);
      cam.poster();
      // A new share link.
      await page.mouse.move(470, 600, { steps: 10 });
      for (let i = 0; i < 5; i++) { await page.mouse.wheel(0, 150); await wait(page, 120); }
      await wait(page, 500);
      page.linksBefore = await shareLinks(page);
      await cam.focus(page.getByTestId('share-link-new'), { zoom: 2, pad: 40 });
      await wait(page, 1600);
      await point(page, page.getByTestId('share-link-create'));
      await wait(page, 600);
      await cam.focus(page.getByTestId('share-links').locator('li.sl-item').first(), { zoom: 2, pad: 30 });
      await wait(page, 2300);
      cam.wide();
      await wait(page, 2700);
    },
    async cleanup(page) {
      // Revoke only the link the clip made; the plan's own links stay.
      const fresh = await page.getByTestId('share-links').evaluate((el, before) =>
        [...el.querySelectorAll('li.sl-item')]
          .filter((li) => !before.includes(li.querySelector('input.sl-url')?.value))
          .map((li) => li.dataset.testid.replace('share-link-', '')), page.linksBefore ?? []);
      for (const id of fresh) {
        await page.getByTestId(`share-link-revoke-${id}`).click().catch(() => {});
        await wait(page, 800);
        const yes = page.getByRole('dialog').getByRole('button', { name: /Zrušit odkaz|Ano|Potvrdit/ });
        if (await yes.count()) await yes.first().click().catch(() => {});
        await wait(page, 800);
      }
      await page.mouse.wheel(0, -2000);
      const sw = page.getByTestId('plan-hide-ends');
      if ((await sw.getAttribute('aria-checked')) === 'true' || (await sw.isChecked().catch(() => false))) await sw.click();
      await wait(page, 1500);
    },
  },
};

/** The id of a stop by its name. Ids change with the daily data, so look it up. */
async function stopId(page, name) {
  await page.goto(`${APP}/connections`);
  await page.getByTestId('connections-from').fill(name);
  const first = page.locator('[data-testid^="connections-from-suggestion-"]').filter({ hasText: name }).first();
  await first.waitFor({ timeout: 15000 });
  return (await first.getAttribute('data-testid')).replace('connections-from-suggestion-', '');
}

/** The addresses of the share links on the open plan. */
async function shareLinks(page) {
  return page.getByTestId('share-links').evaluate((el) =>
    [...el.querySelectorAll('input.sl-url')].map((x) => x.value));
}

/** Finds the MapLibre map of the page and keeps it as window.__m. */
async function findMap(page) {
  await page.locator('.maplibregl-map').waitFor();
  return page.evaluate(() => {
    const el = document.querySelector('.maplibregl-map');
    const fk = Object.keys(el).find((k) => k.startsWith('__reactFiber'));
    const seen = new Set();
    const isMap = (o) => o && typeof o === 'object' && typeof o.flyTo === 'function' && typeof o.getCenter === 'function';
    const scan = (o, d) => {
      if (!o || typeof o !== 'object' || d > 4 || seen.has(o)) return null;
      seen.add(o);
      if (isMap(o)) return o;
      for (const k of Object.keys(o)) {
        if (['return', 'child', 'sibling'].includes(k)) continue;
        try { const r = scan(o[k], d + 1); if (r) return r; } catch (e) { /* a getter that throws */ }
      }
      return null;
    };
    let f = el[fk];
    for (let i = 0; f && i < 80; i++, f = f.return) {
      const r = scan(f.memoizedState, 0) || scan(f.memoizedProps, 0) || scan(f.stateNode, 0);
      if (r) { window.__m = r; return true; }
    }
    return false;
  });
}

/** Opens a plan of the signed-in user in the map (the trip list, then "M"). */
async function openPlan(page, title) {
  await page.goto(`${APP}/plan`);
  const row = page.getByTestId('plans-row').filter({ hasText: title }).first();
  await row.waitFor({ timeout: 20000 });
  await row.click();
  await wait(page, 1200);
  await page.keyboard.press('m');
  await page.getByTestId('plan-tab-info').waitFor({ timeout: 20000 });
}
