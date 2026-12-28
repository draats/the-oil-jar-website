import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

/**
 * RFC-4180 CSV parser (handles quoted commas, escaped quotes "", CRLF/LF, and UTF-8 BOM from Excel).
 */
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

const ProductRowSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  subtitle: z.string().default(''),
  category: z.enum(['rollers', 'skincare', 'soaps', 'essential-oils']),
  categoryLabel: z.string().min(1),
  size: z.string().min(1),
  priceZar: z.string().optional().default(''),
  priceNote: z.string().optional().default(''),
  inStock: z.string().optional().default('true'),
  featured: z.string().optional().default('false'),
  badge: z.string().optional().default(''),
  latinName: z.string().optional().default(''),
  image: z.string().min(1),
  shortDesc: z.string().min(1),
  ingredients: z.string().min(1),
  directions: z.string().min(1),
  safety: z.string().min(1),
});

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: 'rollers' | 'skincare' | 'soaps' | 'essential-oils';
  categoryLabel: string;
  size: string;
  priceZar: number | null;
  priceDisplay: string;
  inStock: boolean;
  featured: boolean;
  badge: string;
  latinName: string;
  image: string;
  shortDesc: string;
  ingredients: string;
  directions: string;
  safety: string;
}

export function formatZar(amount: number): string {
  return `R ${amount.toLocaleString('en-ZA', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function loadProductsFromCsv(): Product[] {
  const csvPath = path.resolve(process.cwd(), 'catalog', 'products.csv');
  const raw = fs.readFileSync(csvPath, 'utf8');
  const table = parseCsv(raw);

  if (table.length < 2) {
    throw new Error(`catalog/products.csv must include a header row and at least one product.`);
  }

  const headers = table[0].map((h) => h.trim());
  return table.slice(1).map((cols, index) => {
    const record: Record<string, string> = {};
    headers.forEach((h, i) => {
      record[h] = (cols[i] ?? '').trim();
    });

    const parsed = ProductRowSchema.safeParse(record);
    if (!parsed.success) {
      throw new Error(
        `Invalid row ${index + 2} in catalog/products.csv: ${parsed.error.message}`
      );
    }

    const r = parsed.data;
    const numericPrice =
      r.priceZar !== '' && !Number.isNaN(Number(r.priceZar.replace(/[^\d.-]/g, '')))
        ? Number(r.priceZar.replace(/[^\d.-]/g, ''))
        : null;

    const priceDisplay = r.priceNote
      ? r.priceNote
      : numericPrice !== null
        ? formatZar(numericPrice)
        : 'Enquire for price';

    const inStock = !['false', 'no', '0', 'out'].includes(r.inStock.toLowerCase());
    const featured = ['true', 'yes', '1'].includes(r.featured.toLowerCase());

    return {
      id: r.id,
      name: r.name,
      subtitle: r.subtitle,
      category: r.category,
      categoryLabel: r.categoryLabel,
      size: r.size,
      priceZar: numericPrice,
      priceDisplay,
      inStock,
      featured,
      badge: r.badge,
      latinName: r.latinName,
      image: r.image.startsWith('/') ? r.image : `/${r.image}`,
      shortDesc: r.shortDesc,
      ingredients: r.ingredients,
      directions: r.directions,
      safety: r.safety,
    };
  });
}

export const products: Product[] = loadProductsFromCsv();
export const featuredProducts: Product[] = products.filter((p) => p.featured).slice(0, 4);
