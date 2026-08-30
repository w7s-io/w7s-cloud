# W7S Cloud Action Linked Repositories

## w7s-io/w7s-core

- Validates `x-w7s-application` against the leaf `w7s.json` name.
- Applies application identity to deployment isolation and observability.

## omattic/inbox

- Uses one workflow per deployable `apps/*` folder.
- Workflows use GitHub `paths` filters and pass the matching folder as `working-directory`.
