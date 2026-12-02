---
title: "HWINFO_zipper"
order: 2
period: "2026"
summary: "Offline Windows desktop utility that sanitizes noisy HWiNFO64 CSV telemetry logs into statistical .txt summaries and grouped .jpeg charts via fault-isolated QThread workers."
stack:
  - Python 3.12
  - PySide6
  - pandas
  - Matplotlib
  - Pillow
repoUrl: "https://github.com/shaqwest/HWINFO_zipper"
---

## 1. Problem

HWiNFO64 exports dense CSV hardware telemetry logs containing duplicate headers, non-UTF-8 characters, inconsistent sensor columns, and thousands of rows per session. Manually inspecting thermal throttling, voltage drops, or clock stability in spreadsheets is slow and error-prone—especially when sharing diagnostic results offline.

## 2. System Architecture

```text
+-----------------------+      Signal / Slot       +--------------------------+
|   PySide6 Main UI     | <----------------------> |  QThread Worker Pool     |
|  (Responsive GUI)     |   Progress / Error Msg   |  (Fault-Isolated Jobs)   |
+-----------------------+                          +------------+-------------+
                                                                |
                                                                v
                                                   +--------------------------+
                                                   |  CSV Sanitization Layer  |
                                                   |  (pandas / encoding fix) |
                                                   +------------+-------------+
                                                                |
                                        +-----------------------+-----------------------+
                                        v                                               v
                          +---------------------------+                   +---------------------------+
                          |  Statistical Summary      |                   |  Grouped Chart Renderer   |
                          |  (Min / Max / Avg .txt)   |                   |  (Matplotlib -> Pillow)   |
                          +---------------------------+                   +---------------------------+
```

## 3. Engineering Trade-Offs

- **Fault-Isolated QThread Workers:** Heavy pandas parsing and Matplotlib rendering run off the main Qt event loop so the Windows desktop UI stays responsive and a malformed CSV fails gracefully without crashing the application.
- **Offline Desktop Execution:** Processing runs 100% locally with zero cloud uploads, keeping large telemetry logs fast to process and usable on air-gapped or freshly built test benches.
- **Grouped `.jpeg` Charts + `.txt` Reports:** Exporting compact Pillow-compressed JPEGs alongside plain-text statistical summaries keeps output bundles lightweight enough to attach directly to bug reports or hardware forums.

## 4. Verification & CI/CD

- **Telemetry Edge Cases:** Tested against noisy HWiNFO64 logs containing malformed encodings, missing sensor samples, and repeated header rows from interrupted logging sessions.
- **Artifact Integrity:** Verified that generated `.txt` summaries match raw min/max/average column aggregates and that grouped charts render cleanly without overlapping axis labels.