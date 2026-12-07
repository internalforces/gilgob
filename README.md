# gilgob

개발하면서 배운 개념과 프로젝트에서 내린 결정을 기록하는 개인 기술 블로그입니다. 공부하다 생긴 질문, 직접 확인해 본 과정, 그 과정에서 이해한 개념을 글로 쓰고 서로 연결합니다.

[블로그 바로가기](https://internalforces.github.io/gilgob/)

## 처음 읽을 글

1. [DNS는 어떻게 동작할까?](https://internalforces.github.io/gilgob/knowledge/network/dns는-어떻게-동작할까/) — 도메인 이름으로 IP 주소를 찾는 과정을 따라가며 DNS 레코드와 캐시의 역할을 살펴봅니다.
2. [`dig +trace`로 DNS 조회 경로와 접속 장애 구분하기](https://internalforces.github.io/gilgob/logs/2026-09-03-dns-trace-and-troubleshooting/) — 앞의 개념을 터미널에서 확인하고, DNS 조회에 성공했는데도 웹사이트가 열리지 않을 때 어디를 살펴볼지 정리한 학습 기록입니다.

## 글 작성과 로컬 확인

Obsidian에서 **Open folder as vault**를 선택해 [content/](content/)를 엽니다. 이 폴더에 쓴 글이 블로그의 원본입니다.

1. 글 성격에 맞는 [템플릿](content/templates/)으로 컬렉션 폴더에 새 글을 만듭니다. 작성 중에는 문서 상단에 `draft: true`를 명시합니다.
2. 본문에서 관련 글을 `[[DNS는 어떻게 동작할까?]]`처럼 연결합니다. 컬렉션 선택과 첨부 방법은 [글 작성 가이드](gilgob-harness/docs/content-authoring/README.md)에 있습니다.
3. Node.js 22와 npm을 준비한 뒤 저장소 루트에서 아래 명령으로 초안을 미리 봅니다.

   ```bash
   npm ci
   npm run dev
   ```

공개할 준비가 되면 `draft: false`로 바꾸고 `npm run verify`로 확인합니다. 브라우저 테스트와 GitHub 활동 영역의 상태별 검증 방법은 [개발·검증 명령어 문서](gilgob-harness/commands.md)에 있습니다.
