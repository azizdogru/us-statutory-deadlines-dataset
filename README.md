# us-statutory-deadlines-dataset

Plain JSON and CSV tables covering all 50 U.S. states and Washington, D.C. for four recurring civil statutory areas:

- Residential security deposit return windows, caps, and sublease landlord-consent rules
- State DMV seller release-of-liability / notice-of-transfer reporting windows and official form numbers
- State notary acts, jurat statutes, criminal perjury citations, and unsworn declaration rules
- County real-estate deed conveyance statutes, witness requirements, and common transfer tax exemptions

I compiled these tables from enacted state codes while building small browser-side lookup utilities. Publishing them here as plain static files (zero dependencies, MIT licensed) so anyone building a tenant helper, spreadsheet, civic-tech script, or compliance checker doesn't have to scrape 51 state legislatures from scratch.

## Files

| Dataset | JSON | CSV | Rows |
| :--- | :--- | :--- | :---: |
| Security deposits & sublease consent | `data/security-deposit-and-sublease-laws.json` | `data/security-deposit-and-sublease-laws.csv` | 51 |
| DMV seller release deadlines | `data/dmv-seller-release-deadlines.json` | `data/dmv-seller-release-deadlines.csv` | 51 |
| Notary & perjury statutes | `data/notary-and-perjury-statutes.json` | `data/notary-and-perjury-statutes.csv` | 51 |
| Deed recording & witness rules | `data/real-estate-deed-recording-rules.json` | `data/real-estate-deed-recording-rules.csv` | 51 |

TypeScript interfaces for all four files live in `types/index.ts`.

## Quick Usage

### Node / TypeScript

```ts
import deposits from './data/security-deposit-and-sublease-laws.json';

const ca = deposits.find((row) => row.code === 'CA');
console.log(ca?.deposit_return_days, ca?.deposit_statute);
// 21 Cal. Civ. Code § 1950.5
```

### Python

```python
import csv

with open("data/dmv-seller-release-deadlines.csv", newline="", encoding="utf-8") as f:
    rows = {r["code"]: r for r in csv.DictReader(f)}

print(rows["TX"]["official_form"], rows["TX"]["reporting_deadline_days"])
```

## Field Notes

- **Dates and day counts:** `deposit_return_days` and `reporting_deadline_days` reflect statewide statutory defaults. Some cities (e.g., San Francisco, NYC, Chicago, Seattle) enforce stricter local housing ordinances on top of state law.
- **Witness counts:** `requires_witnesses` and `witness_count` in `real-estate-deed-recording-rules.*` reflect subscribing-witness requirements for standard residential conveyances (for example, Florida's two-witness requirement under Fla. Stat. § 689.01). County recorders may also impose separate margin or transfer-declaration attachments.
- **DMV forms:** Some jurisdictions handle seller release through plate surrender rather than a standalone NRL form; check `official_form` and `governing_statute` before hardcoding agency workflows.

## Browser Lookup Tools Built From These Tables

If you just want to look up a single state or calculate a deadline without pulling the repo:

- [Sublease Consent & Deposit Return Deadline Tracker](https://ussubleaseform.com/guides/sublease-landlord-consent-and-deposit-deadline-tracker)
- [Roommate Prorated Rent & Security Deposit Split Calculator](https://usroommateform.com/guides/roommate-security-deposit-and-prorated-rent-calculator)
- [50-State Notary & Perjury Statutes Table](https://usaffidavitform.com/notary-statutes-by-state)
- [Quitclaim Deed Transfer Tax Exemption Checker](https://usquitclaimdeed.com/guides/quitclaim-deed-transfer-tax-exemption-checker)
- [50-State DMV Release of Liability Laws](https://dmvreleaseform.com/dmv-release-laws-by-state)

## Corrections & Updates

State legislatures amend deposit caps, notary rules, and DMV reporting deadlines regularly. If you catch an outdated citation or a newly enacted bill, open an issue or PR with a link to the enacted statute or official `.gov` page and I will update both the JSON and CSV files.

## Disclaimer

Reference data only, not legal advice. Always verify current session laws, municipal housing ordinances, and county clerk filing rules before relying on a deadline in a live dispute or filing.
