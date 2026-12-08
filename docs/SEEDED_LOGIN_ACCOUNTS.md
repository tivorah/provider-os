# Local demo accounts

The seed creates a synthetic Harbour Care workspace in a local database or an explicitly targeted, empty Aiven development/staging database. It requires `SEED_DEMO_DATA=true` plus a password supplied through `SEED_ADMIN_PASSWORD`. Remote seeding also requires `SEED_TARGET=host/database`; production mode is blocked.

For the temporary local database initialized in this workspace, the generated password is stored in the ignored, owner-readable `vivaworkbench-api/.local-seed-password` file. Do not commit or share this file. Re-running the seed does not reset existing user passwords or roles.

| Email | Role | App |
| --- | --- | --- |
| `owner@harbourcare.com.au` | Owner | Web |
| `admin@harbourcare.com.au` | Administrator | Web |
| `roster1@harbourcare.com.au` | Roster coordinator | Web |
| `accounts@harbourcare.com.au` | Finance officer | Web |
| `people@harbourcare.com.au` | HR manager | Web |
| `quality@harbourcare.com.au` | Compliance manager | Web |
| `ava.williams@harbourcare.com.au` | Support worker | Mobile |
| `liam.smith@harbourcare.com.au` | Support worker | Mobile |
| `amelia.taylor@harbourcare.com.au` | Support worker | Mobile |
| `jack.harris@harbourcare.com.au` | Support worker | Mobile |

The seed also creates four synthetic participants, four workers, four upcoming published shifts, a payroll review period, and invoice records. The shift dates are relative to the day seeding runs. `auditor@harbourcare.com.au` and the remaining roster coordinator accounts are also created.
