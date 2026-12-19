# TDDux

If it quacks like a bug...

See the [repository README](https://github.com/tddux/tddux#readme) for what this plugin is,
how to install it, and how to use its skills: `tddux-red` (`/tddux:tddux-red`), `tddux-green` (`/tddux:tddux-green`) and
`tddux-refactor` (`/tddux:tddux-refactor`), which do the red, green and refactor steps, and `tddux-coach`
(`/tddux:tddux-coach`), which explains and guides.

## Install

In Claude Code, add the marketplace and install the plugin:

```text
/plugin marketplace add tddux/tddux
/plugin install tddux@tddux
```

## Upgrading from 0.1.x

In 0.2.0 the green-step skill is `tddux-green` (`/tddux:tddux-green`), and its GREEN line names the move with no
rank number. The 0.2.0 migration note in the [CHANGELOG](https://github.com/tddux/tddux/blob/main/CHANGELOG.md) lists
what to change and how to update an installed copy.
