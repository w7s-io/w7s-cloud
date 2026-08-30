# W7S Cloud Action State

- The action supports independently deployed monorepo folders through `working-directory`.
- A leaf `w7s.json` `name` is validated and sent as `x-w7s-application`.
- Usage-only and logs-only checks run in the selected working directory and include the application identity.
