# AeroShield — first call summary

From AxiomChainLabs. AeroShield is the client project. We are hiring the team to finish Phase 1.

Use this on the intro call if they ask for a short note. On the first call, also send `first-call/AeroShield-project-brief.pdf` and `first-call/AeroShield-current-work.pdf`.

## The job

AeroShield is a parametric cover desk for an aviation and airport logistics partner. The brand and airport stay unnamed. Phase 1 is flight delay and cancellation cover.

A policy holds:
- flight number
- route
- departure time
- delay band
- cover, premium, and payout
- policy commitment

## What the contracts must do

- issue a flight delay policy at least 24 hours before departure
- lock payout capital in the vault
- take a delay report
- settle only after 2-of-3 oracle consensus
- keep the audit commitment

## Where the work sits

About 20 percent is done. Phase 1 has to be finished by 28 March 2027.

Already in the repo:
- policy issue and lookup
- vault lock started
- one oracle post
- partner screen with a local policy list

Still open:
- 2-of-3 consensus
- payout
- screen wired to the contracts
- staging deploy

## Dates

Staging by 20 March 2027.
Handover by 28 March 2027.

## Technology

Solidity, Hardhat, Ethereum.

## Next step

If the contract person is real and free, we book the code walkthrough. If the last call goes well, Tom signs the NDA and we send 25 percent.
