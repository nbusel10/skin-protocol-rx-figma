# Client quiz ranking workbook

CSV tabs you can import into one Google Sheet or Excel workbook and send to the client for re-ranking.

## Files (import in this order)

| Tab name | File |
|---|---|
| Instructions | `00-Instructions.csv` |
| Coverage Note | `01-Coverage-Note.csv` |
| Serums | `02-Serums.csv` |
| Cleansers | `03-Cleansers.csv` |
| Moisturizers | `04-Moisturizers.csv` |
| Weekly TripleGlow | `05-Weekly-TripleGlow.csv` |
| Q5 Upgrade | `06-Q5-Upgrade.csv` |

## Import into one Google Sheet

1. Open [Google Sheets](https://sheets.google.com) → **Blank spreadsheet**.
2. **File → Import → Upload** → choose `00-Instructions.csv`.
3. Choose **Replace spreadsheet** on the first file.
4. For each remaining CSV: **File → Import → Upload** → **Insert new sheet(s)** → Import data.
5. Rename tabs to match the table above if needed.
6. Share the sheet with the client (**Editor** so they can fill **Client rank** columns).

## Import into Excel

1. Open Excel → **Data → Get Data → From File → From Folder** (or open each CSV and copy into a workbook as its own sheet).
2. Or: Data → From Text/CSV for each file into the same workbook.

## What the client fills

- **Serums:** `Client rank (1 = top)` per concern; blank = do not recommend for that concern.
- **Cleansers / Weekly / Moisturizers / Q5:** fill the Client columns and Comments.

Current ranks match the live quiz in `src/lib/buildProtocol.ts`.
