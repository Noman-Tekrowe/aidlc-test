# Unit Test Instructions — U2 Pages Delivery

Use the existing Vitest runner. This unit inspects export settings and workflow files without starting remote jobs. Test the event triggers, ordered CI checks, artifact path, deployment permissions and deployment job dependency.

```sh
npm exec -- vitest run tests/pages-delivery.test.ts
```

The production export and browser smoke check are separate Build and Test evidence. No coverage floor applies to this unit.
