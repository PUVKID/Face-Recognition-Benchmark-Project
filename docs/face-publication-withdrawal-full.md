# Complete comparison

Baseline `1fbb1517cd9eb3c9ac74c10082c4ce0043858f77`. This generated comparison itself is excluded.

~~~~~diff
diff --git a/.github/publication-queue.json b/.github/publication-queue.json
index befda8f..16f1cbb 100644
--- a/.github/publication-queue.json
+++ b/.github/publication-queue.json
@@ -1,13 +1,5 @@
 {
   "schema_version": 1,
   "repository": "PUVKID/Face-Recognition-Benchmark-Project",
-  "entries": [
-    {
-      "id": "face-stage1-revision3",
-      "date": "2026-12-04",
-      "not_before": "2026-12-04T09:00:00+09:00",
-      "payload_commit": "6bdaea35952d38f38ebbcb8b29a3b9c85cf69d1a",
-      "payload_sha256": "3692acce49f2c29eaf8c209d58c23b9facf038aafc0b2fe5d0bcc055e195c3cb"
-    }
-  ]
+  "entries": []
 }
\ No newline at end of file
diff --git a/README.md b/README.md
index f4c5952..6227390 100644
--- a/README.md
+++ b/README.md
@@ -1,3 +1,6 @@
+> **공개 반영 보류 · 본인이 수행한 실험으로 소개하지 않습니다.**
+> 이 저장소에는 기획·개발 과정의 기록이 포함되어 있습니다. 저장된 출력은 곽윤석이 직접 수행·확인한 연구 성과로 소개하지 않습니다. 게시 예약을 취소하고 프로필의 프로젝트 목록에서 제외했습니다.
+
 <a id="-face-recognition-benchmark-project"></a>
 
 <!-- readme-header32:start -->
@@ -16,13 +19,6 @@
   <a href="docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A84.md"><img src="assets/readme/level-4.svg" alt="LEVEL 4 - Advanced" width="92" height="32" /></a>
   <a href="docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A85.md"><img src="assets/readme/level-5.svg" alt="LEVEL 5 - Expert" width="92" height="32" /></a>
 </p>
-<picture>
-  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/readme/flow-ko-dark-mobile.svg" />
-  <source media="(max-width: 600px)" srcset="assets/readme/flow-ko-light-mobile.svg" />
-  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/flow-ko-dark.svg" />
-  <source media="(prefers-color-scheme: light)" srcset="assets/readme/flow-ko-light.svg" />
-  <img src="assets/readme/flow-ko-light.svg" alt="얼굴 모델·LFW: TopoFR-R200 · Glint360K → LFW 쌍 비교: 6,000쌍 · 10-fold 평가 → 실측·전이 준비: IJB-C 미측정 · CT 준비" width="100%" />
-</picture>
 <!-- readme-header32:end -->
 
 
diff --git a/docs/REVISION_INDEX.md b/docs/REVISION_INDEX.md
index 2301387..998df80 100644
--- a/docs/REVISION_INDEX.md
+++ b/docs/REVISION_INDEX.md
@@ -1,3 +1,6 @@
+> **공개 반영 보류 · 본인이 수행한 실험으로 소개하지 않습니다.**
+> 이 저장소에는 기획·개발 과정의 기록이 포함되어 있습니다. 저장된 출력은 곽윤석이 직접 수행·확인한 연구 성과로 소개하지 않습니다. 게시 예약을 취소하고 프로필의 프로젝트 목록에서 제외했습니다.
+
 <!-- language-choice:start -->
 🔵 **한국어** · [English overview](../en/README.md)
 <!-- language-choice:end -->
diff --git a/docs/face-publication-withdrawal.md b/docs/face-publication-withdrawal.md
new file mode 100644
index 0000000..c681082
--- /dev/null
+++ b/docs/face-publication-withdrawal.md
@@ -0,0 +1,10 @@
+# 게시 범위 정정 / Publication scope correction
+
+| 항목 / Item | 정정 / Correction |
+| --- | --- |
+| 개인 실험 소개 / Personal experiment attribution | 요청·기획 기록을 실제 수행한 실험으로 간주하지 않습니다. Planning requests do not establish that a personal experiment was performed. |
+| 예약 / Queue | face-stage1-revision3 게시 예약 취소. Scheduled publication cancelled. |
+| 프로필 / Portfolio | 한국어·영어 프로젝트 목록과 LEVEL 1–5 안내에서 제외했습니다. Removed from Korean/English project lists and all five reading levels. |
+| 기존 기록 / Existing records | 별도 개발 기록으로 구분하며 검증된 개인 연구 성과로 사용하지 않습니다. Retained development records are not used as validated personal research results. |
+
+[정정 전체 비교 / Full correction diff](face-publication-withdrawal-full.md)
diff --git a/docs/읽기안내/레벨1.md b/docs/읽기안내/레벨1.md
index aa03e02..c5cfbca 100644
--- a/docs/읽기안내/레벨1.md
+++ b/docs/읽기안내/레벨1.md
@@ -1,3 +1,6 @@
+> **공개 반영 보류 · 본인이 수행한 실험으로 소개하지 않습니다.**
+> 이 저장소에는 기획·개발 과정의 기록이 포함되어 있습니다. 저장된 출력은 곽윤석이 직접 수행·확인한 연구 성과로 소개하지 않습니다. 게시 예약을 취소하고 프로필의 프로젝트 목록에서 제외했습니다.
+
 <!-- language-choice:start -->
 🔵 **한국어** · [English overview](../../en/README.md)
 <!-- language-choice:end -->
diff --git a/docs/읽기안내/레벨2.md b/docs/읽기안내/레벨2.md
index 8d5fbbb..6064162 100644
--- a/docs/읽기안내/레벨2.md
+++ b/docs/읽기안내/레벨2.md
@@ -1,3 +1,6 @@
+> **공개 반영 보류 · 본인이 수행한 실험으로 소개하지 않습니다.**
+> 이 저장소에는 기획·개발 과정의 기록이 포함되어 있습니다. 저장된 출력은 곽윤석이 직접 수행·확인한 연구 성과로 소개하지 않습니다. 게시 예약을 취소하고 프로필의 프로젝트 목록에서 제외했습니다.
+
 <!-- language-choice:start -->
 🔵 **한국어** · [English overview](../../en/README.md)
 <!-- language-choice:end -->
diff --git a/docs/읽기안내/레벨3.md b/docs/읽기안내/레벨3.md
index b1dd636..d3cc11e 100644
--- a/docs/읽기안내/레벨3.md
+++ b/docs/읽기안내/레벨3.md
@@ -1,3 +1,6 @@
+> **공개 반영 보류 · 본인이 수행한 실험으로 소개하지 않습니다.**
+> 이 저장소에는 기획·개발 과정의 기록이 포함되어 있습니다. 저장된 출력은 곽윤석이 직접 수행·확인한 연구 성과로 소개하지 않습니다. 게시 예약을 취소하고 프로필의 프로젝트 목록에서 제외했습니다.
+
 <!-- language-choice:start -->
 🔵 **한국어** · [English overview](../../en/README.md)
 <!-- language-choice:end -->
diff --git a/docs/읽기안내/레벨4.md b/docs/읽기안내/레벨4.md
index ae13219..a2729e4 100644
--- a/docs/읽기안내/레벨4.md
+++ b/docs/읽기안내/레벨4.md
@@ -1,3 +1,6 @@
+> **공개 반영 보류 · 본인이 수행한 실험으로 소개하지 않습니다.**
+> 이 저장소에는 기획·개발 과정의 기록이 포함되어 있습니다. 저장된 출력은 곽윤석이 직접 수행·확인한 연구 성과로 소개하지 않습니다. 게시 예약을 취소하고 프로필의 프로젝트 목록에서 제외했습니다.
+
 <!-- language-choice:start -->
 🔵 **한국어** · [English overview](../../en/README.md)
 <!-- language-choice:end -->
diff --git a/docs/읽기안내/레벨5.md b/docs/읽기안내/레벨5.md
index c2cdcbd..0dd526c 100644
--- a/docs/읽기안내/레벨5.md
+++ b/docs/읽기안내/레벨5.md
@@ -1,3 +1,6 @@
+> **공개 반영 보류 · 본인이 수행한 실험으로 소개하지 않습니다.**
+> 이 저장소에는 기획·개발 과정의 기록이 포함되어 있습니다. 저장된 출력은 곽윤석이 직접 수행·확인한 연구 성과로 소개하지 않습니다. 게시 예약을 취소하고 프로필의 프로젝트 목록에서 제외했습니다.
+
 <!-- language-choice:start -->
 🔵 **한국어** · [English overview](../../en/README.md)
 <!-- language-choice:end -->
diff --git a/en/README.md b/en/README.md
index 14ea51b..7c31de2 100644
--- a/en/README.md
+++ b/en/README.md
@@ -1,3 +1,6 @@
+> **Publication on hold — not a personally performed experiment.**
+> This repository contains planning and generated development records. Its saved outputs are not presented as research performed or validated by Kwak Yunsuk. Scheduled publication has been cancelled and the project removed from the portfolio.
+
 <a id="-face-recognition-benchmark-project"></a>
 
 <!-- readme-header32:start -->
@@ -17,13 +20,6 @@
   <a href="../docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A85.md"><img src="../assets/readme/level-5.svg" alt="LEVEL 5 - Expert (Korean source)" width="92" height="32" /></a>
 </p>
 <p align="center"><small>LEVEL links open the Korean source at the same reading level.</small></p>
-<picture>
-  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="../assets/readme/flow-en-dark-mobile.svg" />
-  <source media="(max-width: 600px)" srcset="../assets/readme/flow-en-light-mobile.svg" />
-  <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/flow-en-dark.svg" />
-  <source media="(prefers-color-scheme: light)" srcset="../assets/readme/flow-en-light.svg" />
-  <img src="../assets/readme/flow-en-light.svg" alt="Face models and LFW: TopoFR-R200 · Glint360K → LFW pair evaluation: 6,000 pairs · 10-fold evaluation → Measurements and transfer: IJB-C not measured; CT in preparation" width="100%" />
-</picture>
 <!-- readme-header32:end -->
 
 
~~~~~
