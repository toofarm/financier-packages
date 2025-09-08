# Project Rules for financier-packages

This file contains project-specific rules for AI coding assistants working on this project.
These rules are synchronized from the Context Server when explicitly requested.

**Project:** financier-packages  
**Description:** Shared packages and utilities for the financier project  
**Last Updated:** 2025-09-08 22:31:37 UTC  
**Total Rules:** 3

---

## Active Project Rules

### Behavior Rules

#### Don't edit any files without user approval

**Enforcement Level:** block

**Priority:** 10

**Applies To:** edit_file, search_replace, write

**Action:** edit

**Condition:** require_approval

---

#### Ensure we always use the most current version of packages when adding new dependencies

**Enforcement Level:** warn

**Priority:** 1

**Action:** unknown

**Condition:** always

---

### Constraint Rules

#### Create files only upon explicit request

**Enforcement Level:** block

**Priority:** 9

**Applies To:** write, create_file

**Constraint:** none

---


## Usage Notes

- These rules are synchronized from the Context Server when explicitly requested
- Rules are applied based on their priority and enforcement level
- To modify these rules, update them in the Context Server rather than editing this file directly
- This file will be overwritten when rules are synced

## Rule Types

- **Behavior Rules:** Define how the AI should behave in specific situations
- **Constraint Rules:** Set limitations on what the AI can do
- **Guideline Rules:** Provide guidance and best practices
- **Environment Rules:** Define environment-specific behaviors

For more information about project rules, see the Context Server documentation.
