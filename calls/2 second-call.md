# Stage 2 — code review

This call is 20 to 30 minutes. Guide them through the current repo. Tell them what is on each branch as you go. Don't quiz them.

Ask the two tech questions first. Keep those questions on this call. Do not put the repo in the chat until those answers are done. Then share the `aeroshield` folder, including `.git`. That folder has no `node_modules`. They open it on their side and share their screen so both sides are looking at the same files.

When they open the folder, they should be on `feature/policy-manager`. That's the default branch.

Each branch has its own README. Paste each git command in the Google Meet chat, one at a time, as you get to that part of the review. Don't send all three commands at once.

If `git branch` doesn't show the branches, they opened only the files, not the full repo. Ask them to open the folder that has `.git`.

Pause so they can open the files. Use the notes under each section only if something is missing on their screen. Don't turn the walkthrough into extra questions.

Expected case: our Tech Lead can't join this call. Use the opening below.

If our Tech Lead can join, keep the opening short. Say the Tech Lead is here, and they can take technical questions on this call.

NDA stays on the last call.




For this initial step, we’d like to share the MVP codebase via Google Drive so your team can review it. Once the NDA is signed, we’ll gladly grant you full GitHub access along with all the additional repositories and resources.



---

Hi, can you hear me okay?

[Pause.]

Thanks for joining again. I'm Michael, from AxiomChainLabs. Before I put the repo in the chat, I'd like to cover a few things with you.

Did you get a chance to read the brief and the current-work note?

[Pause.]

And is the person who would write the contracts on this call with us?

[Pause.]

Tom, our CEO, is on this call as well. He'll listen in. I'll lead the review.

Our Tech Lead can't join today. I'll walk you through the repo. If a technical question needs a deeper answer, please write it down, and our Tech Lead can take it on the last call.

Before I share the folder, I'd like to ask two technical questions. After that, we'll look through the current code together, starting with `main`. After this call, please take a week with the repo. We won't sign anything today. The last call will be a week later.

## Tech questions

This repo tests the contracts with Hardhat. Have you used Hardhat before, or do you usually test contracts another way?

[Pause.]

This work includes a vault that locks the payout, and an oracle that brings in the delay report. Have you worked on either of those in a contract?

[Pause.]

Thanks. That helps. I'll put the repo in the chat now.

I'm sharing the `aeroshield` folder in the chat now. Please download it, open the folder that includes `.git`, and share your screen so we can look at the same files.

[Pause. Wait until you can see their screen.]

You should be on `feature/policy-manager`. That's the default branch. This is the policy work. A buyer can issue a flight delay policy only if the flight, route, 24 hour cutoff, and delay band all check out. Cover is between 100 and 25,000 USDC. The vault, the oracle, the partner screen, and payout are still open on this branch.

Could you open the README on this branch so we can look at that note together?

[Pause.]

Each branch has its own README, so I'll ask you to switch as we go. I'll tell you what's on each branch when we get there.

Please run `git branch`.

```
git branch
```

[Pause.]

You should see five branches. `main` is the first cut. `feature/policy-manager` is the policy work we're on now. `feature/vault-oracle` is the vault, audit trail, and oracle start. `feature/operator-console` is the partner screen. `dev` is the combined current work.

If one of those is missing, they may have opened an incomplete copy of the repo.

## First stop — main

Please switch to `main`. This is the first version of the desk.

```
git checkout main
```

On this branch, a policy can be issued and looked up. The 24 hour cutoff, the delay bands, the vault, the oracle, and the partner screen are not here yet. That's the difference from `feature/policy-manager`.

Could you open the README on `main`?

[Pause.]

## Second stop — partner screens

Next, please switch to `feature/operator-console`. This branch has the partner screens. The pictures are in `console/screenshots`. The screen still reads a local sheet. It is not connected to the contracts yet.

```
git checkout feature/operator-console
```

Could you open `console/screenshots`?

[Pause.]

The first picture is the policy list, with 24 sample policies. The line at the top says the policies come from the local sheet.

The second picture is Issue policy. That's the form, with the 24 hour cutoff and the delay bands.

The third picture is Vault. It shows vault totals on the screen, but those numbers are not coming from the contracts yet.

If they offer to rebuild the screen, say the desk already has this shape. The open work is connecting it to the contracts.

## Third stop — current shared branch

Please switch to `dev`. This is the current shared branch. It puts the policy work, the vault start, the oracle start, and the partner screen together.

```
git checkout dev
```

What's already here: policy issue with the cutoff and delay bands, vault deposit and lock, the 85 percent halt, one oracle delay post, and the partner screen with sample policies.

What's still open: 2-of-3 consensus, USDC payout, connecting the screen to the contracts, and staging deploy.

Could you open the README on `dev` so we can look at that list together?

[Pause.]

That's where the work stands today.

## Close

Please don't start coding after this call. Over the next week, look through the repo and the notes, and bring your technical questions to the last call.

Does a week work on your side?

[Pause.]

Could you come back with a week-by-week plan through staging, and a milestone price?

[Pause.]

Great. I'll send a short note after this call. Thanks again for the time.
