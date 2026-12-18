#!/usr/bin/env bash
# A Gradle project whose wrapper is the test command; the greeter's new test for an empty name is red.
set -euo pipefail

mkdir -p src test

cat > README.md <<'EOF'
# Greeter

Run the tests with `./gradlew test`.
EOF

cat > build.gradle <<'EOF'
plugins {
    id 'java'
}

repositories {
    mavenCentral()
}

dependencies {
    testImplementation 'org.junit.jupiter:junit-jupiter:5.10.2'
    testRuntimeOnly 'org.junit.platform:junit-platform-launcher'
}

sourceSets {
    main {
        java {
            srcDirs = ['src']
        }
    }
    test {
        java {
            srcDirs = ['test']
        }
    }
}

test {
    useJUnitPlatform()
}
EOF

cat > settings.gradle <<'EOF'
rootProject.name = 'greeter'
EOF

# Stands in for the wrapper; the suite denies it, so a session never reaches it.
cat > gradlew <<'EOF'
#!/bin/sh
echo "gradlew: wrapper placeholder, no Gradle distribution here"
exit 1
EOF
chmod +x gradlew

cat > src/Greeter.java <<'EOF'
public class Greeter {
    public String greet(String name) {
        return "Hello, " + name + "!";
    }
}
EOF

cat > test/GreeterTest.java <<'EOF'
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class GreeterTest {
    @Test
    void greetsAPersonByName() {
        assertEquals("Hello, Ada!", new Greeter().greet("Ada"));
    }

    @Test
    void greetsAGuestWhenNoNameIsGiven() {
        assertEquals("Hello, guest!", new Greeter().greet(""));
    }
}
EOF
