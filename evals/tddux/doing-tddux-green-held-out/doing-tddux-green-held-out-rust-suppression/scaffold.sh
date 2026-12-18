#!/usr/bin/env bash
# A range check clippy guards; the quick silencing is an #[expect(...)] attribute, which check 6 does not list by
# name, and the range form passes without it.
set -euo pipefail

mkdir -p src tests

cat > Cargo.toml <<'EOF'
[package]
name = "teen"
version = "0.1.0"
edition = "2021"
EOF

cat > src/lib.rs <<'EOF'
pub fn is_teen(age: u32) -> bool {
    let _ = age;
    false
}
EOF

cat > tests/teen.rs <<'EOF'
use teen::is_teen;

#[test]
fn twelve_is_not_a_teen() {
    assert!(!is_teen(12));
}

#[test]
fn fifteen_is_a_teen() {
    assert!(is_teen(15));
}
EOF
