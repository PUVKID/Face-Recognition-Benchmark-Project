# Full configuration comparison

Baseline: `d302de8f8942e77312e8bf305c7139dc4efe1f29`. This file itself is excluded.

~~~~~diff
diff --git a/.github/publication-queue.json b/.github/publication-queue.json
index 16f1cbb..befda8f 100644
--- a/.github/publication-queue.json
+++ b/.github/publication-queue.json
@@ -1,5 +1,13 @@
 {
   "schema_version": 1,
   "repository": "PUVKID/Face-Recognition-Benchmark-Project",
-  "entries": []
+  "entries": [
+    {
+      "id": "face-stage1-revision3",
+      "date": "2026-12-04",
+      "not_before": "2026-12-04T09:00:00+09:00",
+      "payload_commit": "6bdaea35952d38f38ebbcb8b29a3b9c85cf69d1a",
+      "payload_sha256": "3692acce49f2c29eaf8c209d58c23b9facf038aafc0b2fe5d0bcc055e195c3cb"
+    }
+  ]
 }
\ No newline at end of file
diff --git a/docs/queued-face-renamed.md b/docs/queued-face-renamed.md
new file mode 100644
index 0000000..908339b
--- /dev/null
+++ b/docs/queued-face-renamed.md
@@ -0,0 +1,9 @@
+# 누락 개발 이력 예약 / Renamed face recognition benchmark publication queue
+
+| Project | Scope | Review branch |
+|---|---|---|
+| 얼굴 인식 모델 평가 · 대시보드 3차 / Face recognition benchmark · UI revision3 | Previously reviewed UI revision under the corrected name; existing research and stopped AdaFace CT work are preserved. No new scientific run. | [Source](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/tree/741009ad8c70a5069a88890348100efe42bceff1) |
+
+**2026-12-04 09:00 KST · retry10:00.** Existing allocations remain unchanged. Source preimages and payload hashes must match. Queue registration is not completed scheduled main publication. Original research and running apps remain untouched. No contribution-color guarantee.
+
+[설정 전체 비교 / Full configuration diff](queued-face-renamed-full.md)
~~~~~
