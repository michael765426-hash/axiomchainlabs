# Acceptance path

1. Underwriter deposits USDC into the flight delay vault.
2. Buyer issues a flight delay policy at least 24 hours before departure.
3. A purchase inside the 24 hour cutoff fails.
4. The vault locks the payout amount.
5. A new policy fails if vault utilization would pass 85 percent.
6. Oracle reports arrive and 2-of-3 consensus is reached.
7. A valid delay or cancellation pays the holder in USDC.
8. The audit trail matches the policy commitment.
