# Security policy

## Reporting a vulnerability

Report vulnerabilities privately, through either channel:

- **GitHub private vulnerability reporting** — [github.com/blood-grimoire/grimoire/security/advisories/new](https://github.com/blood-grimoire/grimoire/security/advisories/new)
- **Email** — terramike@gmail.com

Please do not open a public issue for a vulnerability. Include what you found, the version or commit you found it in, and the steps that reproduce it, as far as you have them.

This is a small team's policy. Reports are read and answered on a best-effort basis; no response time is promised.

## Scope

The book's work runs in the operating categories stated in the README:

| Category | Network | Authority |
|---|---|---|
| Grimoire developer tools | Local and laboratory | Declared capabilities |
| Blood XRPL qualification | Testnet | Disposable test keys |
| Hookcraft and Castle | Xahau testnet | Experimental account authority |
| Ledger Console and Cartridge House | XRPL mainnet and testnet | House-controlled issuance |
| SanguineOS | Mixed | Application-specific |

Local tools operate without signing authority unless explicitly documented. Ledger experiments use disposable test accounts and testnet funds. The Cartridge House operates separately under its published mainnet controls. The Cartridge House operates on XRPL mainnet under house-controlled issuance, with its limits stated in its own record (the Ledger Console repo and STATUS.md). A report that touches the House's issuance authority, or any component's stated restrictions, is in scope wherever it is found.

The project is experimental and has not completed independent security qualification. CAST is not qualified, and CAST is not authorized.

## Accountable human

Final authorization for custody, signing, deployment, or mainnet use belongs to a named human: **Mike Mingucci**. Agents implement, test, document, and review. Agents do not hold that authorization.
