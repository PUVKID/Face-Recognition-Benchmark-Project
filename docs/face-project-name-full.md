# Complete comparison

Baseline `780d360aebcce84db69c54f51f74ebedac87ba49`. This generated comparison itself is excluded.

~~~~~diff
diff --git a/.github/publication-queue.json b/.github/publication-queue.json
index 7661c93..16f1cbb 100644
--- a/.github/publication-queue.json
+++ b/.github/publication-queue.json
@@ -1,13 +1,5 @@
 {
   "schema_version": 1,
-  "repository": "PUVKID/Face-CT-Transfer-Project",
-  "entries": [
-    {
-      "id": "face-stage1-revision3",
-      "date": "2026-12-04",
-      "not_before": "2026-12-04T09:00:00+09:00",
-      "payload_commit": "661e09cb959e60b7908d93239334d3b01dc041ec",
-      "payload_sha256": "e3633be5f67d5591717b245155b08a8a8bf518cd7db5027aeef275740344a3d4"
-    }
-  ]
+  "repository": "PUVKID/Face-Recognition-Benchmark-Project",
+  "entries": []
 }
\ No newline at end of file
diff --git a/README.md b/README.md
index 0272313..f4c5952 100644
--- a/README.md
+++ b/README.md
@@ -1,9 +1,9 @@
-<a id="-face-ct-transfer-project"></a>
+<a id="-face-recognition-benchmark-project"></a>
 
 <!-- readme-header32:start -->
-<a name="face-ct-transfer-project"></a>
+<a name="face-recognition-benchmark-project"></a>
 <p align="center"><img src="assets/readme/icon.svg" alt="" width="72" height="72" /></p>
-<h1 align="center" id="project-title">Face CT Transfer Project</h1>
+<h1 align="center" id="project-title">Face Recognition Benchmark Project</h1>
 <p align="center">얼굴 모델 평가와 CT 전이 준비</p>
 <p align="center">
   <a href="README.md"><img src="assets/readme/language-ko-active.svg" alt="한국어 · 현재 언어" width="126" height="32" /></a>
diff --git a/docs/face-project-name.md b/docs/face-project-name.md
new file mode 100644
index 0000000..5d0799a
--- /dev/null
+++ b/docs/face-project-name.md
@@ -0,0 +1,14 @@
+# Face Recognition Benchmark Project
+
+| 구분 / Item | 변경 / Change |
+|---|---|
+| 이름 / Name | Face CT Transfer Project → Face Recognition Benchmark Project |
+| 완료 범위 / Completed scope | 얼굴 모델의 LFW 평가 / Face-model LFW evaluation |
+| 구분 / Boundary | 중단된 이전 AdaFace CT 실험과 새 모델의 CT 준비를 완료 결과와 구분 / Stopped earlier AdaFace CT experiments and new-model CT preparation remain distinct |
+| 기존 기록 / History | 원본 연구·실행 기록·커밋을 보존 / Original research, run records and commits preserved |
+| 예약 / Queue | 기존 UI 3차 예약을 이름 변경에 맞춰 재검토하는 동안 잠시 보류 / UI-revision-3 publication is temporarily held while its reservation is migrated to the new name |
+
+실험을 새로 실행하지 않았습니다. 이름 변경을 연구 성과로 계산하지 않습니다.
+No new scientific run is performed or claimed by this naming correction.
+
+[전체 변경 / Complete changes](face-project-name-full.md)
diff --git a/docs/queued-face-orbit.md b/docs/queued-face-orbit.md
index 1e0afa8..a199974 100644
--- a/docs/queued-face-orbit.md
+++ b/docs/queued-face-orbit.md
@@ -2,7 +2,7 @@
 
 | Project | Scope | Review branch |
 |---|---|---|
-| Face CT 1단계 3차 / Stage1 revision3 | Build204modules, Node19 and HTTP12; source/UI only, not GPU research completion. | [Source](https://github.com/PUVKID/Face-CT-Transfer-Project/tree/035c83b66e2f21c80b61682a570c8def5514bfde) |
+| Face Recognition Benchmark 1단계 3차 / Stage1 revision3 | Build204modules, Node19 and HTTP12; source/UI only, not GPU research completion. | [Source](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/tree/035c83b66e2f21c80b61682a570c8def5514bfde) |
 | Codex Orbit 42차 UI 소스 / Revision42 UI source | Historical41-based branch; current44 preserved. No installer, full-app or research-performance claim. | [Source](https://github.com/PUVKID/Codex-Orbit/tree/80ee3fcc805dcd2fac07d04cd350ccf67a6f4a91) |
 
 **2026-12-04 09:00 KST · retry10:00.** Existing allocations remain unchanged. Source preimages and payload hashes must match. Queue registration is not completed scheduled main publication. Original research and running apps remain untouched. No contribution-color guarantee.
diff --git a/docs/읽기안내/레벨1.md b/docs/읽기안내/레벨1.md
index 0a79bcf..aa03e02 100644
--- a/docs/읽기안내/레벨1.md
+++ b/docs/읽기안내/레벨1.md
@@ -2,7 +2,7 @@
 🔵 **한국어** · [English overview](../../en/README.md)
 <!-- language-choice:end -->
 
-# Face-CT-Transfer-Project — LEVEL 1 - Beginner
+# Face-Recognition-Benchmark-Project — LEVEL 1 - Beginner
 
 <details>
 <summary>다른 읽기 수준 선택</summary>
diff --git a/docs/읽기안내/레벨2.md b/docs/읽기안내/레벨2.md
index 45df83f..8d5fbbb 100644
--- a/docs/읽기안내/레벨2.md
+++ b/docs/읽기안내/레벨2.md
@@ -2,7 +2,7 @@
 🔵 **한국어** · [English overview](../../en/README.md)
 <!-- language-choice:end -->
 
-# Face-CT-Transfer-Project — LEVEL 2 - Explorer
+# Face-Recognition-Benchmark-Project — LEVEL 2 - Explorer
 
 <details>
 <summary>다른 읽기 수준 선택</summary>
diff --git a/docs/읽기안내/레벨3.md b/docs/읽기안내/레벨3.md
index d853694..b1dd636 100644
--- a/docs/읽기안내/레벨3.md
+++ b/docs/읽기안내/레벨3.md
@@ -2,7 +2,7 @@
 🔵 **한국어** · [English overview](../../en/README.md)
 <!-- language-choice:end -->
 
-# Face-CT-Transfer-Project — LEVEL 3 - Practitioner
+# Face-Recognition-Benchmark-Project — LEVEL 3 - Practitioner
 
 <details>
 <summary>다른 읽기 수준 선택</summary>
diff --git a/docs/읽기안내/레벨4.md b/docs/읽기안내/레벨4.md
index 5b32729..ae13219 100644
--- a/docs/읽기안내/레벨4.md
+++ b/docs/읽기안내/레벨4.md
@@ -2,7 +2,7 @@
 🔵 **한국어** · [English overview](../../en/README.md)
 <!-- language-choice:end -->
 
-# Face-CT-Transfer-Project — LEVEL 4 - Advanced
+# Face-Recognition-Benchmark-Project — LEVEL 4 - Advanced
 
 <details>
 <summary>다른 읽기 수준 선택</summary>
diff --git a/docs/읽기안내/레벨5.md b/docs/읽기안내/레벨5.md
index 66c92fd..c2cdcbd 100644
--- a/docs/읽기안내/레벨5.md
+++ b/docs/읽기안내/레벨5.md
@@ -2,7 +2,7 @@
 🔵 **한국어** · [English overview](../../en/README.md)
 <!-- language-choice:end -->
 
-# Face-CT-Transfer-Project — LEVEL 5 - Expert
+# Face-Recognition-Benchmark-Project — LEVEL 5 - Expert
 
 <details>
 <summary>다른 읽기 수준 선택</summary>
diff --git a/en/README.md b/en/README.md
index af2b8c9..14ea51b 100644
--- a/en/README.md
+++ b/en/README.md
@@ -1,9 +1,9 @@
-<a id="-face-ct-transfer-project"></a>
+<a id="-face-recognition-benchmark-project"></a>
 
 <!-- readme-header32:start -->
-<a name="face-ct-transfer-project"></a>
+<a name="face-recognition-benchmark-project"></a>
 <p align="center"><img src="../assets/readme/icon.svg" alt="" width="72" height="72" /></p>
-<h1 align="center" id="project-title">Face CT Transfer Project</h1>
+<h1 align="center" id="project-title">Face Recognition Benchmark Project</h1>
 <p align="center">Face-model evaluation and preparation for CT transfer</p>
 <p align="center">
   <a href="../README.md"><img src="../assets/readme/language-ko-link.svg" alt="한국어" width="126" height="32" /></a>
~~~~~
