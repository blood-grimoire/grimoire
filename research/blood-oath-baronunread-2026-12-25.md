# Research notes — Blood Oath, an authentication library in Blood

Filed 2026-12-25. Source: an X post by @baronunread on 2026-12-25, the repo `baronunread/blood-oath` on GitHub, and the docs site at `oath.bloodpkgs.org`. Mike sent the post link on 2026-12-25. This note reads the repo README, the repo `proofs/README.md`, and the docs speed page firsthand on the same day. The court built nothing. The court ran nothing. Every project claim below comes from those sources, with the source named.

## What the project is

- Blood Oath is an authentication library written in Blood. The repo tagline reads: accounts and sign-in for Blood apps. The post frames the library as Better Auth, but written in Blood.
- The license is MIT.
- GitHub records the creation date as 2026-12-24. GitHub records 21 stars at filing time.
- The current release is 0.1.0. The install text asks for Blood 0.0.23 and Clang 16 or newer. The pin matches the court pin exactly.
- The demo stands at `blood-oath.dev` and keeps everything in memory. The docs stand at `oath.bloodpkgs.org`. The browser client stands on npm under the name `blood-oath`.

## What stands implemented, per the repo README

The README holds a section with the name What works. The list below follows that section.

- Sign up with email and password, with address confirmation. Sign in and sign out. Forgot password, reset password, and change password flows.
- Change of account address, with a link to the new address.
- A session list per user. The user can end one session or all other sessions. One user holds at most 100 sessions, and a new session ends the one unused for longest.
- GitHub sign-in, with add and remove. The library never joins accounts by email address.
- Growing waiting times after wrong passwords. A browser that signed in since the last password change, or that used a mailed reset link, carries a count of its own, so a stranger cannot lock the owner out by guessing.
- Account deletion, with a final letter to the owner.
- Two-factor sign-in with an authenticator app, and recovery codes for a lost phone.
- Passkeys, as a sign-in method and as a second step. The passkey checks come from a second project, `ericfode/blood-passkey`.
- A letter to the owner when the password or a sign-in method changes.
- Organizations, with roles and permissions of the app own design, and invitations.
- API keys for people and organizations, with permissions, an end date, and a request limit. The store keeps only the hash of each key.
- Device login under RFC 8628. A command line tool shows a code, and the user approves the code in the browser.
- Hooks for the app at account creation, move, use, and deletion. A hook can refuse.
- Two stores: SQLite and PostgreSQL, beside the tables of the app itself.
- An Effect client for the browser.
- A migration package that moves users, second steps, organizations, API keys, and passkeys over from Better Auth.
- A test package for the apps that use the library, with a signed-in user, the letters, and cheap hashing.
- Tests run against both databases and over HTTP. CI builds the example app and signs a user up on every push, and runs the example in three browsers.

The post named a subset: email and password, GitHub sign-in, sessions, SQLite and Postgres, and the Effect client, with more coming soon. The repo record at filing time lists more than the post named, as working. The post understates the repo. The note records the repo as the fuller source.

## The capability shape

- The README prints a table of the folders with the reach of each package. The core package, `oath`, holds the rules and the tables and knows nothing about HTTP. Its reach is the clock and random numbers only.
- The HTTP packages hold the routes, the cookies, and the cross-site checks. The GitHub package holds three requests and holds the network reach. The mail packages hold the queue and the sending.
- The design speaks the capability language in the open. Each package declares what it may touch, and the table prints the declarations for the reader.

## The model checks, as the project claims them

This section records the project claims as claims. The court has not run the checker on these models.

- The repo holds a `proofs` folder. The folder README states the design: the sign-in rules stand as small models, checked by Blood own checker, `pkg/verify`. The checker tries every order in which the steps can happen and looks for one order that breaks the rule.
- Ten models stand in the folder: reset link use, password version binding, sign-in method removal, address confirmation, GitHub state matching, device approval, organization owner counting, passkey challenge use, second step code use, and two-factor activation.
- Each model carries a switch that removes its rule. The tests require both answers: the rule proves with the switch on, and the model breaks with the switch off.
- The project states the scope of the proof in its own words, in a section named What this does not prove. The models are models of the design, not the finished code. The models cover only the steps written in them, with two or three requests at a time. The folder names `verify.refine` as the future step that can run the code against the same models.
- The demo site runs the checker in the reader browser. The proofs build to WebAssembly for the site. The site draws the whole map of each rule, with the rule and without it, as veins. The tests hold the drawn map to the number of situations and steps the checker counted.

## The speed claims, as the project states them

This section records the project claims as claims. The court has not repeated the measurements.

- The docs hold a speed page with the method in the open. The runs happened on 2026-12-24, on twelve small rented servers. The tables show the middle server, and the text states the spread.
- The session check is the headline operation: a page reads the cookie, asks the database, and answers. Blood Oath on SQLite: 46,700 answers per second. Better Auth on Node: 2,100. Better Auth on Bun: 2,300. The page gives the SQLite ratio as about 18 times, with a per-server range of 9 to 28 times.
- On PostgreSQL: Blood Oath 24,600 per second, Better Auth on Node 3,200, on Bun 3,000. The page gives the ratio as about 7 times, with a range of 3 to 9 times.
- The page narrows its own headline. The same check written by hand in plain Node, one query and one hash with no library, reached 19,900 per second. Blood Oath stands at about twice the hand-written Node. The page states the rest of the gap as the work a bigger library does before it answers.
- The page lists correctness checks beside the speed: 257,000 answers under load, each compared with the person who asked, and none wrong. Session rows deleted from the database gave a refusal on the next request. Every character of a session cookie changed in turn, and none of the changed cookies opened a session.
- One version fact rides with the numbers. The speed page records the runs on Blood 0.0.22. The library install text asks for Blood 0.0.23. The speed record and the current pin differ by one patch release.

## The warning, in both sources

- The post states the warning in the open: do not use the library for real users yet. Blood is pre-alpha, and nobody has audited the crypto.
- The README states the warning at the top, in stronger words: not for real users. Blood is early pre-alpha, and its cryptography and TLS are unaudited. The library is unaudited too. The README directs the reader to demos and development, and links an issue that lists what has to change first.
- The README also prints a What to know section with the sharp edges in the open: the app belongs behind a proxy, a stolen cookie stays powerful for 15 minutes after sign-in, a stranger can block a sign-up by spending the shared letter limit, and SQLite can lose the last moment after a power cut.

## The bloodpkgs.org sighting

- The docs stand at `oath.bloodpkgs.org`. The root site, read firsthand, is a community service that gives free subdomains to Blood projects. A project claims a name by a pull request that adds one line to a `subdomains.json` file. The service welcomes packages, tools, frameworks, playgrounds, tutorials, and community sites.
- The sighting matters as infrastructure. The ecosystem has a shared naming layer for project sites at day three, and a working auth library already lives under it.

## The name collision, on the record

- The court holds a cast spell named Blood Oath. The spell stands in the book at `blood-grimoire/blood-oath`. The spell binds and verifies payloads. Batch C cast the spell on 2026-12-25.
- The library in this note carries the same name. The two projects share no author, no code, and no purpose. One name, two bearers, no relation.
- A third bearer stands in the open. The library README itself points a class of readers elsewhere: a reader who came to prove theorems is directed to `komplexkonjugat/blood-oath`, a project that proves that Blood functions keep their contracts. The name Blood Oath now stands on at least three Blood projects.
- This note records the collision so the book acknowledges the other bearers. The filing proposes no action beyond the record. A namesake line in the court Blood Oath chapter is a next-touch item for that chapter, not part of this filing.

## Court assessment

This section is ours. The sections above are the project record.

- This project is the first public work the court has seen that puts `pkg/verify` model checking at the center of a design. The both-answers test pattern matches the court adversarial habit: a rule earns its place only when the battery shows the break with the rule removed.
- The capability table is the second point of contact. The project publishes the reach of each package in its README, with the core rules package holding the clock and random numbers only. The court law and the project design speak the same language without contact.
- The warning discipline is the third point. The project prints its unaudited state at the top of its README and in its launch post, and prints its sharp edges in a named section. The court records the discipline as part of the sighting.

## The honest limits

- The court has not run this library. No court build, test, or trial stands behind any number in this note. The numbers and the proof claims are the author record, quoted with scope.
- The court holds its own law on the subject matter: no real users, no real credentials, and no production accounts near pre-alpha Blood tooling. The project warning and the court law agree.
- The project is not a spell. The court adopts the project as no dependency. No trial and no adoption stands ordered. Either one needs the word from Mike.
- Relation to the court: none. The court made no contact.
