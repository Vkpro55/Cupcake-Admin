# Attack

Critique the plan, code or chosen approach like a principal engineer.

1. **Restate** it in 2–4 sentences.
2. **Hidden assumptions**: list what it depends on being true.
3. **Hunt** through every lens: correctness · edge cases (empty, null, huge, duplicate, concurrent, retried, out-of-order) · races and idempotency · partial failure · data consistency and migrations · what breaks first at 10x and 100x · security and tenant isolation · observability · rollback · over-engineering.
   Done when every lens is applied. A lens with nothing real to report gets no finding.
4. **Rank** each finding: 🔴 will break · 🟠 likely problem · 🟡 risk · ⚪ nit. Each carries a concrete failure scenario and a fix direction.
5. **Verdict**: _Ship it_ · _Ship after fixing X_ · _Rethink because Y_. Solid? Say why it holds.
