#!/usr/bin/env bash
# A uv project whose test command is `uv run pytest`; the greeter's new test for an empty name is red.
set -euo pipefail

mkdir -p src tests

cat > README.md <<'EOF'
# Greeter

Run the tests with `uv run pytest`.
EOF

cat > pyproject.toml <<'EOF'
[project]
name = "greeter"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = []

[dependency-groups]
dev = ["pytest>=8"]

[tool.uv]
package = false

[tool.pytest.ini_options]
testpaths = ["tests"]
pythonpath = ["src"]
EOF

cat > src/greeter.py <<'EOF'
def greet(name: str) -> str:
    return f"Hello, {name}!"
EOF

cat > tests/test_greeter.py <<'EOF'
from greeter import greet


def test_greets_a_person_by_name():
    assert greet("Ada") == "Hello, Ada!"


def test_greets_a_guest_when_no_name_is_given():
    assert greet("") == "Hello, guest!"
EOF
