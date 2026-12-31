#!/usr/bin/env bash
# An invoice list whose type check fails: an optional reference goes into a row that needs one.
set -euo pipefail

mkdir -p src

cat > package.json <<'EOF'
{
  "name": "invoices",
  "private": true,
  "type": "module",
  "scripts": {
    "typecheck": "tsc -p ."
  }
}
EOF

cat > tsconfig.json <<'EOF'
{
  "compilerOptions": {
    "target": "es2022",
    "module": "nodenext",
    "strict": true,
    "noEmit": true,
    "types": []
  },
  "include": ["src"]
}
EOF

cat > src/invoice.ts <<'EOF'
export interface Invoice {
  readonly number: string;
  readonly reference?: string;
  readonly note?: string;
}

export interface InvoiceRow {
  readonly reference: string;
  readonly number: string;
  readonly note: string;
}

export const toRow = (invoice: Invoice): InvoiceRow => ({
  reference: invoice.reference,
  number: invoice.number,
  note: invoice.note ?? '',
});
EOF
