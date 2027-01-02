import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

function parseCsv(raw: string): string[][] {
  const input = raw.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    const next = input[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows.filter((r) => r.some((c) => c.trim().length > 0));
}

const TestimonialRowSchema = z.object({
  id: z.string().min(1),
  category: z.enum(['general', 'workshop', 'product']),
  author: z.string().min(1),
  location: z.string().optional().default(''),
  context: z.string().optional().default(''),
  quote: z.string().min(1),
  featured: z.string().optional().default('false'),
  published: z.string().optional().default('true'),
  isPlaceholder: z.string().optional().default('false'),
});

export type TestimonialCategory = 'general' | 'workshop' | 'product';

export interface Testimonial {
  id: string;
  category: TestimonialCategory;
  author: string;
  location: string;
  context: string;
  quote: string;
  featured: boolean;
  published: boolean;
  isPlaceholder: boolean;
}

const toBool = (val: string, defaultVal = false) => {
  const v = val.trim().toLowerCase();
  if (!v) return defaultVal;
  return ['true', 'yes', '1'].includes(v);
};

function loadTestimonialsFromCsv(): Testimonial[] {
  const csvPath = path.resolve(process.cwd(), 'catalog', 'testimonials.csv');
  if (!fs.existsSync(csvPath)) return [];

  const raw = fs.readFileSync(csvPath, 'utf8');
  const table = parseCsv(raw);
  if (table.length < 2) return [];

  const headers = table[0].map((h) => h.trim());
  return table
    .slice(1)
    .map((cols, index) => {
      const record: Record<string, string> = {};
      headers.forEach((h, i) => {
        record[h] = (cols[i] ?? '').trim();
      });

      const parsed = TestimonialRowSchema.safeParse(record);
      if (!parsed.success) {
        throw new Error(
          `Invalid row ${index + 2} in catalog/testimonials.csv: ${parsed.error.message}`
        );
      }

      const r = parsed.data;
      return {
        id: r.id,
        category: r.category,
        author: r.author,
        location: r.location,
        context: r.context,
        quote: r.quote,
        featured: toBool(r.featured, false),
        published: toBool(r.published, true),
        isPlaceholder: toBool(r.isPlaceholder, false),
      };
    })
    .filter((t) => t.published);
}

export const allTestimonials: Testimonial[] = loadTestimonialsFromCsv();

export function getTestimonialsByCategory(category: TestimonialCategory): Testimonial[] {
  return allTestimonials.filter((t) => t.category === category);
}
