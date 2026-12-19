/** Shared by the static download and the in-browser project picker. */
import {
  PDFDocument, PDFString, type PDFFont, rgb, degrees,
  pushGraphicsState, popGraphicsState, moveTo, appendBezierCurve, closePath, clip, endPath,
} from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import { CV_PERSON as person, cvEntries, type CvProject } from './data';

type Bytes = Uint8Array | ArrayBuffer;
export interface CvAssets { regular: Bytes; bold: Bytes; photo: Bytes }
const own = (bytes: Bytes) => new Uint8Array(bytes instanceof ArrayBuffer ? bytes.slice(0) : bytes);
const W = 595.28, H = 841.89, left = 28, right = W - left;
const blue = rgb(0.19, 0.36, 0.51), ink = rgb(0.06, 0.075, 0.09);

function circlePath(cx: number, cy: number, r: number) {
  const c = r * 0.5523;
  return [
    moveTo(cx + r, cy),
    appendBezierCurve(cx + r, cy + c, cx + c, cy + r, cx, cy + r),
    appendBezierCurve(cx - c, cy + r, cx - r, cy + c, cx - r, cy),
    appendBezierCurve(cx - r, cy - c, cx - c, cy - r, cx, cy - r),
    appendBezierCurve(cx + c, cy - r, cx + r, cy - c, cx + r, cy),
    closePath(),
  ];
}


export async function buildCvPdf(projects: CvProject[], input: CvAssets): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const regular = await doc.embedFont(own(input.regular), { subset: true });
  const bold = await doc.embedFont(own(input.bold), { subset: true });
  const photo = await doc.embedPng(own(input.photo));
  const entries = cvEntries(projects);
  const width = (s: string, size: number, font = regular) => font.widthOfTextAtSize(s, size);

  // Measure complete entries before placing them. Never split a project across pages.
  function layout(size: number, gap: number, draw = false) {
    let page = draw ? doc.addPage([W,H]) : undefined;
    let pages = 1, y = 46;
    const line = size * 1.23;
    const text = (s: string, x = left, font: PDFFont = regular, pt = size, color = ink, italic = false) =>
      page?.drawText(s, { x, y: H - y, size: pt, font, color, ySkew: degrees(italic ? 11 : 0) });
    const link = (s: string, url: string, x: number, font = regular) => {
      if (!page || !url) return;
      const annot = doc.context.obj({
        Type: 'Annot', Subtype: 'Link', Border: [0,0,0],
        Rect: [x, H-y-3, x+width(s,size,font), H-y+size],
        A: { Type: 'Action', S: 'URI', URI: PDFString.of(url) },
      });
      page.node.addAnnot(doc.context.register(annot));
    };
    const wrap = (s: string, max: number) => {
      const lines: string[] = [];
      let row = '';
      for (const word of s.split(/\s+/)) {
        const next = row ? row + ' ' + word : word;
        if (row && width(next,size) > max) {
          lines.push(row);
          row = word;
        } else row = next;
      }
      return [...lines, row];
    };
    const section = (title: string) => {
      y += gap;
      text(title, left, bold, 12.1, blue);
      page?.drawLine({ start: { x:left, y:H-y-5 }, end: { x:right, y:H-y-5 }, color:blue, thickness:1.2 });
      y += 18;
    };
    function reserve(h: number) {
      if (y + h <= H - 18) return false;
      pages++;
      page = draw ? doc.addPage([W,H]) : undefined;
      y = 35;
      text(person.name, left, bold, 13, blue);
      text('CV  /  ' + pages, right - width('CV  /  ' + pages,size), regular, size, blue);
      y += 13;
      return true;
    }

    text(person.name, left, bold, 22, blue);
    y += 20;
    text(person.role, left, regular, 12.4, blue);
    if (page) {
      const r = 60, cx = right-r, cy = H-91;
      page.pushOperators(pushGraphicsState(), ...circlePath(cx,cy,r), clip(), endPath());
      page.drawImage(photo, { x:cx-r, y:cy-r, width:r*2, height:r*2 });
      page.pushOperators(popGraphicsState());
    }
    y += 20;
    const icons = [
      'M0 1H10V8H0Z M0 1L5 5L10 1',
      'M1 0L3 0L4 3L3 4Q4 6 6 7L7 6L10 7L10 9Q3 10 1 0Z',
      'M5 10Q-2 1 5 0Q12 1 5 10Z M4 4A1 1 0 1 0 6 4A1 1 0 1 0 4 4',
      'M4 3L6 1Q10 0 9 4L7 6M6 7L4 9Q0 10 1 6L3 4M3 7L7 3',
      'M1 1V2M1 3V9M4 3V9M4 5Q9 0 9 6V9',
      'M3 2L2 0L2 3Q-1 8 4 8L4 10M7 2L8 0L8 3Q11 8 6 8L6 10M3 2H7',
    ];
    person.contacts.forEach(([s,url],i) => {
      page?.drawSvgPath(icons[i], { x:left+1, y:H-y+7, scale:0.82, borderWidth:i===4?1.4:0.95, borderColor:blue });
      text(s, left+15);
      link(s,url,left+15);
      y += 16;
    });
    y += 7;
    for (const row of wrap(person.profile, right-left-128)) {
      text(row);
      y += line;
    }

    type Entry = {title:string; role:string; dates?:string; bullets:string[]; url?:string};
    function entry(e: Entry, label: string, first = true, stacked = false) {
      const groups = e.bullets.map(b => wrap(b, right-left-10));
      const height = (groups.flat().length + (stacked ? 2 : 1))*line + 5;
      const split = reserve(height + (first ? gap+18 : 0));
      if (first || split) section(label);
      text(e.title,left,bold);
      if (e.url) link(e.title,e.url,left,bold);
      if (e.dates) text(e.dates, right-width(e.dates,size), regular,size,blue);
      if (stacked) {
        y += line;
        text(e.role,left,bold);
      } else text(', ' + e.role, left+width(e.title,size,bold), regular,size,ink,true);
      y += line;
      for (const rows of groups) {
        text('•',left);
        for (const row of rows) {
          text(row,left+10);
          y += line;
        }
      }
      y += 5;
    }
    entry(person.experience,'EXPERIENCE',true,true);
    entry(person.education,'EDUCATION',true,true);
    entries.forEach((p,i) => entry({
      ...p, role:p.course, url:'https://vidanstojic.me/projects/'+p.id+'/',
    },'PROJECTS',i===0));

    reserve(gap + 18 + person.skills.length*(line+4));
    section('SKILLS');
    for (const [label,value] of person.skills) {
      text(label+':',left,bold);
      text(value,left+width(label+': ',size,bold));
      y += line+4;
    }
    entry(person.organisation,'ORGANISATIONS');
    reserve(gap + 18);
    section('LANGUAGES');
    text(person.languages);
    return {pages, bottom:y};
  }

  // Use extra whitespace on short CVs, then reduce gaps before shrinking type.
  const options = [[9.4,23],[9.4,21],[9.4,14],[9.4,10],[9.2,9],[9,8],[8.8,7]];
  const plans = options.map(([size,gap]) => ({size,gap,...layout(size,gap)}));
  const count = Math.min(...plans.map(p => p.pages));
  const chosen = plans.find(p => p.pages === count)!;
  layout(chosen.size, chosen.gap, true);
  doc.setTitle(person.name + ' — CV');
  doc.setAuthor(person.name);
  doc.setLanguage('en');
  doc.setCreator('vidanstojic.me');
  return doc.save();
}
