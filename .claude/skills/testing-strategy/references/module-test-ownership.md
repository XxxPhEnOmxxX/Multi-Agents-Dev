# Module Test Ownership

## Purpose

Keep automated tests owned by the same architectural module as the behavior or contract they validate.

## Mandatory placement rule

For a modular project, every automated test source file must have an explicit owning module and live under that module's test root:

```txt
src/modules/[module]/tests/
```

If the project uses a different module root, preserve the same rule relative to that root:

```txt
[module-root]/[module]/tests/
```

Do not place automated test source files in a generic root-level `tests/` directory by default.

## Internal organization is planned, not global

This base template defines only the module test root. It must not prescribe global subdirectories such as:

```txt
unit/
integration/
contract/
e2e/
fixtures/
builders/
helpers/
```

During feature or test planning, define only the internal structure actually justified by that module's:

- observable behaviors and risks;
- test types and boundaries;
- language, framework, and runner conventions;
- adapters, persistence, UI, and external contracts;
- fixtures, builders, doubles, or environment needs.

Record the chosen internal organization in the feature design or tasks before creating test files. Reuse the existing module pattern when one already exists.

## Cross-module behavior

A test that spans multiple modules must still have one explicit owner.

Planning must choose:

1. the module that initiates or composes the behavior; or
2. an existing composition/application module responsible for the cross-module flow.

Store the test under that owner's `tests/` directory and document the modules exercised. If no legitimate owner exists, stop and make an architecture decision before creating the test. Do not solve ambiguous ownership by creating a generic root test folder.

## Non-modular or legacy projects

If a target project has no module structure, define an equivalent ownership boundary in the technical architecture before adding automated tests. Migration may be incremental, but new tests must not deepen an unowned global test structure without an explicit approved transition plan.

## Allowed root-level test artifacts

Root-level files may configure or orchestrate the test runner when the toolchain requires them, for example configuration, setup entrypoints, reports, or generated artifacts. They must not become the default location for module-owned automated test source files.

## Planning output

For every automated test plan, record:

```txt
Owning module:
Module root:
Module test root:
Test type / boundary:
Planned internal path:
Reason for this internal organization:
Cross-module scope, if any:
Run command:
```

## Validation

A test placement is valid only when:

- the owning module is explicit;
- the test source path is inside that module's `tests/` root;
- the internal path was chosen during planning or follows an approved existing pattern;
- cross-module scope has a documented owner;
- no generic root test directory was introduced as a shortcut.
