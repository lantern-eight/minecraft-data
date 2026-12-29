# This Fork

`lantern-eight/minecraft-data` is a fork of [PrismarineJS/minecraft-data](https://github.com/PrismarineJS/minecraft-data)
kept for the [Mindcraft-CE Fair-Play Integration Fork](https://github.com/lantern-eight/mindcraft-ce), a Minecraft AI
player for Java and Bedrock Edition. It carries work that isn't in an upstream release yet: the Minecraft 26.3 data
from three open pull requests, the 26.4 data from two more, and seven fixes of our own. Mindcraft does not install this repository directly. It
installs [lantern-eight/node-minecraft-data](https://github.com/lantern-eight/node-minecraft-data), which carries this
repository's `data/` folder (with `doc/`, `schemas/` and `README.md`) as plain files, copied from a tag of this
`integration` branch.

The base is upstream release 3.120.0 (which adds Bedrock 1.26.70), merged into the 26.3 pull request stack. It is a
release and not `master`, so the data matches the node-minecraft-data release of the same number. Between releases
upstream's `master` only adds protocol version numbers.

## Branches

| Branch | What it is |
|---|---|
| `master` | Upstream's `master`, exactly. Never committed to |
| `integration` | Upstream plus everything below, for both editions. node-minecraft-data copies its tags. Changes come in by merge only |
| `fix/<name>` | One fix of ours, cut from upstream `master`, offered upstream as a pull request |
| `pc26_3-attribute-mapper`, `pc26_3-entity-look`, `pc26_4-entity-look` | Fixes of ours to the 26.3 and 26.4 data, cut from the heads of #1345 and #1358 because those files only exist there, offered as #1348, #1374 and #1373 |

## Changes on `integration`

| Change | From | Upstream | Edition | Leaves when |
|---|---|---|---|---|
| The `pc_26_3` scaffold: 26.3's version entry and generated `protocol.json`, other files borrowed from older versions | rom1504bot's generated PR, head `e4cbec4` | [#1300](https://github.com/PrismarineJS/minecraft-data/pull/1300) open | Java | a release has 26.3 |
| 26.3 protocol and data fixes found in live play: packet ids, light masks, entity metadata, slot components, regenerated items and blocks | @DallasCarraher's PR, head `924e26d` | [#1301](https://github.com/PrismarineJS/minecraft-data/pull/1301) open, stacked on #1300 | Java | a release has 26.3 |
| The same PR's branch also carries the pre-merge 26.2 commits and the `clientTickEndPacket` feature flag | @DallasCarraher, inside #1301 | 26.2 merged as [#1298](https://github.com/PrismarineJS/minecraft-data/pull/1298); the flag is [#1304](https://github.com/PrismarineJS/minecraft-data/pull/1304) open | Java | a release has 26.3 and #1304 |
| More 26.3 fixes checked against a vanilla server (spectator action, command parsers, sign update, teams), 26.3 data from the data generator, loot and commands | @suisarbre's PR, head `312f3ca` | [#1345](https://github.com/PrismarineJS/minecraft-data/pull/1345) open, stacked on #1301 | Java | a release has 26.3 |
| Release 3.119.0, merged into the stack (`8c38773`) so the rest of the data is current | upstream release | [#1342](https://github.com/PrismarineJS/minecraft-data/pull/1342) merged | both | the next release is merged |
| Release 3.120.0, with Bedrock 1.26.70 (`d2a8e07`) | upstream release | [#1362](https://github.com/PrismarineJS/minecraft-data/pull/1362) merged ([#1360](https://github.com/PrismarineJS/minecraft-data/pull/1360) is the 1.26.70 data) | both | the next release is merged |
| The Minecraft 26.4 data (`pc/26.4`, protocol 778): generated game data, the protocol in `pc/latest/proto.yml`, entity metadata keys, a `loginPacket` captured from a vanilla server, item default components; and the `animateWithoutSwings` feature flag (26.3 on). 26.3 and older are untouched. Here 26.4's `windows` point at `pc/1.20.3`, as 26.2 and 26.3 do in this fork, where the PR has `pc/1.16.1` | rom1504bot's generated PR with @u9g's work on it, head `0ef6b67` | [#1358](https://github.com/PrismarineJS/minecraft-data/pull/1358) open | Java | a release has 26.4 |
| What #1358 leaves out of 26.4: all 97 static registries (`registries`), the vanilla recipes as the game has them (`vanillaRecipes`), 26.4's own `windows` (with the crafter) and `mapIcons`, enchantments with `supportedItems` and `rarity`, a check of every 26.4 packet id against Mojang's packet report (`tools/js/validateJava264Packets.js`), and notes in `doc/java-26.4.md`. The 26.4 pull requests of the other libraries are built on this data. Where both PRs have a file, #1358's stays: its generator output is newer (block drops, tool speeds, biome categories), its login packet is a vanilla server's, and its protocol is this PR's plus the swing hand as `main_hand`/`off_hand`. The `entityActionUsesStringMapper` flag this PR adds stays out, as in #1358 | @NextdoorPsycho's PR, head `a2dc0ae` | [#1359](https://github.com/PrismarineJS/minecraft-data/pull/1359) open | Java | a release has 26.4 with these, or the other libraries stop reading them |
| The entity attribute key mapper follows the registry order in 26.1-26.3, so movement speed is read under its own name (`cf005a2`) | our fix, `pc26_3-attribute-mapper` | [#1348](https://github.com/PrismarineJS/minecraft-data/pull/1348) open, 26.3 only; 26.2's is in @Cyverno's [#1344](https://github.com/PrismarineJS/minecraft-data/pull/1344) open; 26.1 only lines its `proto.yml` up with its `protocol.json` | Java | a release has #1348 and #1344 |
| 26.2's sounds are numbered from 0, as the game's registry has them, and its block and entity loot is the 26.2 game's own, where it named blocks 26.2 no longer has | two commits of @Cyverno's PR (`5c0c0273`, `6cff26d8`), taken by `take/pc-26.2-sounds-and-loot`: the rest of it meets this branch's own protocol work | [#1344](https://github.com/PrismarineJS/minecraft-data/pull/1344) open | Java 26.2 | A release has #1344 |
| Bedrock 1.21.60 biomes (used up to 1.26.60) numbered by Bedrock's own ids, so a chunk's biome gets its right name (`e1bcac8`) | our fix, `fix/bedrock-1.21.60-biome-ids` | [#1349](https://github.com/PrismarineJS/minecraft-data/pull/1349) open | Bedrock | a release has #1349 |
| Bedrock's entities and effects from each server build, 1.16.201 and up: all 139 entities of 1.26.70 (the warden, bogged, breeze, creaking, parched, frostbite and other mobs since 1.19 were missing) with the sizes and kinds of its behavior packs, and Bedrock's own effect numbers (Java 1.17's were used). Generated, by @mc-zuri's [bedrock-data-generator](https://github.com/mc-zuri/bedrock-data-generator) (`333203a4`) | our fix, `fix/bedrock-entities-effects`; the generator and its source are @mc-zuri's | [#1367](https://github.com/PrismarineJS/minecraft-data/pull/1367) open | Bedrock | a release has these two files from the generator |
| Bedrock's entity flags numbered as the game does, 1.19.50 and up: every name in `flags_extended` was one bit low, and from 1.26.20 the flags from 128 on are a group of their own, `flags_extended_2` (`48a408d8`). 1.26.10 also listed three names past where its metadata keys end (`7f78c33d`) | our fix, `fix/bedrock-entity-flags` | [#1368](https://github.com/PrismarineJS/minecraft-data/pull/1368) open | Bedrock | a release has it |
| Shears speeds on 26.3's three shears tags: 15, 5 and 2, as vanilla, instead of the generator's 1 (`420c48d`) | our commit, no branch | not offered: without it a bot digs wool stairs and slabs with shears no faster than by hand. It belongs on top of #1345 like #1348 (the generator wrote the 1s), so it waits for that PR to settle | Java | a release has 26.3 with these speeds |
| An entity's look (`packet_entity_look`) reads the ground flag before yaw and pitch on 26.3 and 26.4, as the game writes it since 26.3: whoever turned without moving seemed to look somewhere else | our fixes, `pc26_3-entity-look` (`44e84e08`) and `pc26_4-entity-look` (`35c488d2`) | [#1374](https://github.com/PrismarineJS/minecraft-data/pull/1374) open, stacked on #1345; [#1373](https://github.com/PrismarineJS/minecraft-data/pull/1373) open, into #1358 | Java | releases have 26.3 and 26.4 with these |
| Mushroom stew and the suspicious stews take any two mushrooms on 26.3 and 26.4, as the game's recipes do, where the generated lists had two brown ones alone | our commit, `take/stews-any-two-mushrooms` | not offered: the files exist only in #1345 and #1358 | Java | #1345 and #1358 have it |

## Releases

| Tag | Date | What changed |
|---|---|---|
| `v3.120.0-int.1` | 2026-12-20 | First tag of `integration`: the old `pc26_3-combined` branch (at `d2a8e07`), unchanged, plus this file |
| `v3.120.0-int.2` | 2026-12-21 | Minecraft 26.4's data: #1358 (the generated data and the protocol) and #1359 (registries, vanilla recipes, 26.4's own windows and map icons, fuller enchantments, the packet checks). 26.3 and older, and Bedrock, are byte for byte what `v3.120.0-int.1` has |
| `v3.120.0-int.3` | 2026-12-22 | Bedrock's entities and effects for each version from 1.16.201, made from its own server (the lists had no mob added since 1.19), and its entity flags numbered as the game has them from 1.19.50. The names of 26.4.1's builds in Java's version list. Java's data is otherwise as in `v3.120.0-int.2` |
| `v3.120.0-int.4` | 2026-12-22 | Java 26.2's sounds and loot (from #1344), so the whole suite passes. Bedrock 1.26.10's entity flags as its own protocol has them. Nothing else changes |
| `v3.120.0-int.5` | 2026-12-23 | Java 26.3 and 26.4: a stew takes any two mushrooms. Nothing else changes |
| `v3.120.0-int.6` | 2026-12-29 | Java 26.3 and 26.4: which way an entity looks is read right when it turns without moving. Nothing else changes |

## Working Here

- **Remotes:** `origin` is this fork, `upstream` is PrismarineJS/minecraft-data.
- **Upstream moved:** `git fetch upstream`, `git push origin upstream/master:master`, then merge the new release
  commit (the one `doc/history.md` names, e.g. "Release 3.121.0") into `integration`, not `master` in between. A row
  upstream has merged is marked "merged upstream" and taken out at the next tag.
- **A new fix:** branch `fix/<name>` from `upstream/master` with a test, then `git merge --no-ff fix/<name>` into
  `integration` and add its row here in the same merge. A fix to the 26.3 files can't start from `master` (they
  aren't there): cut it from the head of #1345 instead. Offer it upstream once a Mindcraft release has it.
- **Someone else's pull request:** `git fetch upstream pull/<n>/head:pr/<n>`, merge `pr/<n>` into `integration`,
  add a row naming the head commit taken. If the pull request moves on, merge its new head.
- **Release:** tag the `integration` tip `v<version>-int.<n>` (annotated, never moved; `<n>` starts at 1 for each upstream version and counts up), where `<version>` is
  the last upstream release merged (this repository has no package version; `doc/history.md`'s top entry). Add a row
  under Releases and push the branch and the tag. Then carry the data into node-minecraft-data with its
  `tools/carry-data.sh <this clone> <the tag>`, tag that, and point Mindcraft at node-minecraft-data's tag.
- **Testing:** `cd tools/js && npm install && npm test` (lint, then schema validation and the data audits). It
  runs offline. 3686 pass, none fail, at `v3.120.0-int.6`. The suite also fails itself
  if it takes more than 40 seconds ("the test suite stays fast"), which a busy machine can do.

The system across all the forks is described in Mindcraft's `docs/library-forks.md`.
