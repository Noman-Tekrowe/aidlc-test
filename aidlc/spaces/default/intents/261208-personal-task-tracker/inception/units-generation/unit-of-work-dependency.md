# Unit Dependencies

```yaml
units:
  - name: u1-task-tracker
    kind: ui
    depends_on: []
  - name: u2-pages-delivery
    kind: packaging
    depends_on: [u1-task-tracker]
```

U2 uses the app source, dependency lockfile and package scripts provided by U1. U1 can build and run without U2. U2 needs U1 to verify that the exported page and its assets work under the Pages project path. There are no independent units that can be built and verified simultaneously in isolated checkouts.
