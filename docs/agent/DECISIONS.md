# W7S Cloud Action Decisions

## 2026-08-30: Application Identity Comes From The Leaf Manifest

The reusable action reads `name` from the selected working directory's `w7s.json`. It does not derive identity from a folder path or compare Git commits. Repository workflows decide when to invoke each deployment with GitHub `paths` filters.
