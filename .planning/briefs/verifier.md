# Brief: phase verifier (gsd-verifier)

Verify Phase {phase} "{phase_name}" of the tddux repository at D:\projects\github\LayZeeDK\lz-engineering-claude-plugins
(branch {branch}, HEAD {head_sha}, main checkout). Goal-backward: does the code and shipped text deliver what the
phase promised?

Inputs: ROADMAP.md (Phase {phase} goal and success criteria), REQUIREMENTS.md ({req_ids}), and in
.planning/phases/{phase_dir}/: the SPEC if any, CONTEXT, the PLANs and SUMMARYs, and each INSTRUCTION-REVIEW file.
Review fix rounds changed shipped text after the plans were written: judge against the SPEC, CONTEXT and the
reviews' rulings, not a plan's literal sentences.

Record as notes, not gaps (each item quotes Lars's ruling, its date and AFK-LOG row; an item without one is judged
as usual): {deferred_items}.

{constraints}

Write .planning/phases/{phase_dir}/{phase}-VERIFICATION.md per your contract. Do not commit it.

Finish line: VERIFICATION.md written and read back. Reply with the status (passed, gaps_found or human_needed),
one line per criterion with its verdict, and each gap.
