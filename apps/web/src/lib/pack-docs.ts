/**
 * Static markdown shipped inside every evidence pack (Spec v1 §1).
 * VERIFY.md and SPEC.md are required pack members; UPGRADE.md is the
 * funnel carrier that travels into the buyer's compliance folder.
 */

export const VERIFY_MD = `# Verify this evidence pack — offline, no vendor callback

\`\`\`bash
npx finguard-verify <this-file>.zip
\`\`\`

The verifier recomputes the SHA-256 of every file, checks it against
\`MANIFEST.json\`, recomputes the canonical \`pack_hash\` (Evidence Pack Spec
v1 §3), and — if the pack is signed — verifies the Ed25519 signature against
a key you supply (\`--key\`) or a key registry (\`--registry\`).

No network access is required. The verifier source is MIT:
https://github.com/KGEmmanuel/finguard/tree/main/packages/verify

Format specification:
https://github.com/KGEmmanuel/finguard/blob/main/docs/spec/evidence-pack-v1.md
`;

export const SPEC_MD = `# Evidence Pack Spec — pinned reference

This pack conforms to **Evidence Pack Spec v1.0**.

Canonical specification:
https://github.com/KGEmmanuel/finguard/blob/main/docs/spec/evidence-pack-v1.md

Summary of guarantees:

1. Every enclosed file's SHA-256 and byte count are listed in \`MANIFEST.json\`.
2. \`pack_hash\` is computed over a canonical preimage of
   \`{pack_spec_version, snapshot_id, producer, attested_files}\` — timestamps
   are excluded, so identical inputs always produce an identical hash.
3. Chain of custody: the pack's generation was committed to the audit vault
   (see \`vault_entry_id\` in MANIFEST) before the pack was offered for download.
4. \`signature\`, when present, is Ed25519 over \`ascii(pack_hash)\`; \`key_id\`
   identifies the signing key in a published registry.
`;

export const UPGRADE_MD = `# This is an unsigned pack

Every file in this pack is hash-anchored and can be verified offline, but the pack is
**not signed**. These checks show that the files match the manifest. They do not prove
who produced the pack: anyone can rebuild one that is internally consistent.
`;
