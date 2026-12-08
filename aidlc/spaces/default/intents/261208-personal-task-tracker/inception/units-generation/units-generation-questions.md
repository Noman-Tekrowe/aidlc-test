# Units of Work Questions

## Q1. App and delivery boundaries

How should the work be grouped into Jira stories and pull requests?

A. Two units. One UI unit builds the full tracker and its tests. One packaging unit depends on the app and adds static export, PR checks and automated Pages deployment. Both produce one Pages site.
B. One unit. One UI unit delivers the full tracker, its tests and the Pages workflows in one feature-branch PR.
X. Other (please specify)

[Answer]: A. Two units.
