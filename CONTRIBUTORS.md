# Contributors

## Maintainer

**Roman** ([@baracamera](https://github.com/baracamera)) — design decisions, direction,
review, and every judgement call about what the theme should look like. Owner of this
repository.

## Coding agent

**DeepSeek Harness agent** — an AI coding agent that ran in a DeepSeek Harness session and
did the implementation: the three client layers, the token map, the measuring harness
(token coverage, contrast, loader semantics, computed-style stands for both schemes,
live-window pixel gates), the documentation, and this repository. Model: `deepseek-flash`.

The split is simple and deliberate: the agent wrote and measured the code, the maintainer
decided what it should look like and accepted or rejected each result. Nothing in this
repository was published without a human reading it.

## Upstream

The visual language is ported from **BrutalGarden** by
[Rustam Agamaliev](https://github.com/rustam-aka-rust) —
[obsidian-brutalgarden](https://github.com/rustam-aka-rust/obsidian-brutalgarden), MIT.
Not a contributor to this repository, but the reason it exists. Its license travels with
this bundle as [`LICENSE-BrutalGarden`](LICENSE-BrutalGarden).
