# Observatory: 95-feature expansion specification

The frontend has been split into independent HTML, CSS, and JavaScript modules. This is the **95-feature product backlog** for expanding it into a full build-observability workspace. Items below are requirements, not claims that every feature is already shipped. Existing dashboard, environment cards, event history, file previews, sorting/filtering, source view, diff view, and download/copy controls are the current foundation.


## Navigation and workspace
1. [ ] Dedicated dashboard routes with browser history
2. [ ] Collapsible desktop sidebar and compact mobile navigation
3. [ ] Global command palette with keyboard shortcut
4. [ ] Universal search across paths, commits, events and environments
5. [ ] Recent files and recently opened views
6. [ ] Pinned files and saved explorer locations
7. [ ] Breadcrumb navigation for archive directories
8. [ ] Persistent view preferences
9. [ ] Accessible high-contrast mode
10. [ ] Light, dark and system theme selection

## Build intelligence
11. [ ] Build timeline across production, preprod and staging
12. [ ] Side-by-side environment build comparison
13. [ ] Build fingerprint and bundle identity inspector
14. [ ] Release-to-release change summaries
15. [ ] New, modified, removed and unchanged asset counts
16. [ ] Asset dependency graph
17. [ ] Bundle entrypoint and chunk relationship map
18. [ ] Source-map availability and metadata inspection
19. [ ] Bundle size history and regression detection
20. [ ] Largest-file and largest-change reports

## Code explorer
21. [ ] Directory tree with expandable folders
22. [ ] File-type icons and MIME labels
23. [ ] Image thumbnail grid and full-screen viewer
24. [ ] Video preview with playback controls
25. [ ] Audio preview with waveform metadata
26. [ ] PDF document preview
27. [ ] Font specimen preview
28. [ ] WASM metadata and section viewer
29. [ ] JSON tree viewer with collapsible nodes
30. [ ] CSV table preview
31. [ ] Syntax highlighting by language
32. [ ] Line wrapping toggle
33. [ ] Go-to-line control
34. [ ] Find text within the selected file
35. [ ] Find and replace in a local read-only view
36. [ ] Copy selected lines
37. [ ] Copy file contents
38. [ ] Download original archived file
39. [ ] Open original source URL in a new tab
40. [ ] File metadata side panel

## Diff and history
41. [ ] Unified and split diff modes
42. [ ] Character-level inline diff highlighting
43. [ ] Whitespace-insensitive diff option
44. [ ] Ignore line-ending changes
45. [ ] Diff two selected commits
46. [ ] Diff two selected environments
47. [ ] Per-file commit history
48. [ ] Commit detail view with changed-file list
49. [ ] Commit and file permalink links
50. [ ] Change attribution to monitor run and environment

## Monitoring operations
51. [ ] Environment uptime history
52. [ ] Response-time trend charts
53. [ ] HTTP status distribution
54. [ ] TLS and certificate expiry reporting
55. [ ] Asset fetch retry history
56. [ ] Missing asset and broken dependency report
57. [ ] First-party versus third-party request classification
58. [ ] Known optional asset suppression rules
59. [ ] Alert policy editor
60. [ ] Quiet hours for non-critical notifications

## Archive management
61. [ ] Archive coverage report by environment
62. [ ] Archive completeness validation
63. [ ] Missing snapshot detection
64. [ ] Snapshot retention policy controls
65. [ ] Archive integrity hashes and verification
66. [ ] Duplicate asset detection
67. [ ] Content-addressed asset deduplication
68. [ ] Archive export manifest
69. [ ] Bulk download selected files
70. [ ] Download complete build snapshot as ZIP

## Reports and collaboration
71. [ ] Daily build digest page
72. [ ] Weekly change summary page
73. [ ] Release notes generated from observed diffs
74. [ ] Shareable read-only file links
75. [ ] Shareable diff links
76. [ ] Export change history to CSV
77. [ ] Export build report to JSON
78. [ ] Printable release report
79. [ ] Incident timeline and recovery notes
80. [ ] Annotation notes attached to a build

## Developer tools
81. [ ] REST API endpoint reference page
82. [ ] Live API response inspector
83. [ ] Worker health and deployment metadata view
84. [ ] GitHub Actions run history view
85. [ ] Workflow failure detail view
86. [ ] Archive workflow dispatch history
87. [ ] Request and response header inspector
88. [ ] Asset URL resolver and redirect trace
89. [ ] Robots and cache header inspection
90. [ ] Service-worker and manifest inspection

## Quality and accessibility
91. [ ] Keyboard-only navigation
92. [ ] Screen-reader labels and landmarks
93. [ ] Reduced-motion support
94. [ ] Responsive table and diff layouts
95. [ ] Loading skeletons and explicit empty states

## Implementation rules

- Keep the frontend multi-file: page shell in `site/index.html`, styles in `site/styles/`, and feature modules in `site/js/`.
- Use plain HTML, CSS and JavaScript modules; no heavy UI framework is required.
- Keep the visual language restrained: neutral surfaces, thin borders, readable typography, no neon, no glowing cards, and no decorative gradients.
- All code and media must come from this repository's own Bloxd snapshots. Never treat another monitor repository as a source of Bloxd code.
- Features that need backend data must be backed by an explicit Worker API contract and tests. Do not display fabricated metrics or placeholder results as real monitoring data.
- Preserve mobile usability, especially file navigation and diff reading on iPhone-sized screens.
