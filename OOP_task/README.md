# 포트폴리오 객체지향 개선

## 개선 대상과 변경 전후

기존 Projects 페이지는 웹 개발, 게임, UI 퍼블리싱 데이터 배열을 각각 카드에 매핑해 모든 프로젝트를 표시했습니다. 특정 기술을 사용한 작업만 빠르게 찾을 수 있도록, 한 번의 선택으로 세 섹션을 함께 필터링하는 기능을 추가했습니다.

변경 후에는 공통 `select` 메뉴에서 기술 스택을 고르면 일치하는 카드만 표시됩니다. 선택지는 전체 프로젝트의 기술 스택에서 중복을 제거해 만듭니다. 일치하는 프로젝트가 없는 섹션에는 안내가 표시되고, `All technologies`를 선택하면 원래 분류와 순서로 전체 목록이 돌아옵니다.

[변경 전 소스 보기 (`0c3ebc8`)](https://github.com/Minxx123/portfolio-top/tree/0c3ebc83719dec66bd72c1215f8b396ee0d9ce04/OOP_task)

## 객체의 책임과 협력

| 구성 요소 | 책임 |
| --- | --- |
| [`Project`](src/pages/Projects/Project.ts) | 프로젝트 한 건의 데이터를 보관합니다. 생성할 때 제목을 검증하고, `usesTechnology()`로 자신의 기술 스택에 요청한 기술이 있는지 판단합니다. 카드에 필요한 데이터는 `getData()`로 제공합니다. |
| [`ProjectCatalog`](src/pages/Projects/ProjectCatalog.ts) | 웹·게임·UI 퍼블리싱 데이터를 `Project` 객체로 만들어 보관합니다. 개별 객체에 기술 사용 여부를 물어 분류별 결과를 반환하고, 메뉴에 표시할 기술 목록을 만듭니다. |
| [`Projects`](src/pages/Projects/Projects.tsx) | React 컴포넌트입니다. 선택값을 `useState`로 관리하고 카탈로그에 결과를 요청합니다. 받은 목록을 기존 카드 컴포넌트에 넘겨 표시합니다. |

예를 들어 `CSS`를 고르면 `Projects`가 각 분류의 결과를 카탈로그에 요청합니다. 카탈로그는 각 프로젝트의 `usesTechnology("CSS")`를 호출하고, 일치한 OOPS Community Board와 AI-BOARD Prototype을 반환합니다. `Projects`가 두 카드를 각각 웹 개발과 UI 퍼블리싱 섹션에 표시합니다.

## 설계 결정

1. **개별 항목과 목록 관리의 책임 분리.** `Project`는 개별 항목의 기술 일치 여부를 판단하고, `ProjectCatalog`는 여러 `Project`를 포함해 목록을 관리합니다. TSX에서 배열을 직접 필터링하는 방식은 코드가 짧지만, 이 구조에서는 세 분류에서 같은 조회 규칙을 재사용하고 화면 없이도 조회를 확인할 수 있습니다. 프로젝트를 새로 추가할 때는 [데이터 파일](src/pages/Projects/projectsDatas/data.ts)의 해당 배열에 항목을 추가하면 카드와 필터 선택지에 반영됩니다. 객체 생성과 조회 코드가 추가되며, 현재 일치 규칙은 기술 이름이 정확히 같은지 비교하는 방식입니다.
2. **제목 검증과 데이터 캡슐화.** 생성자는 빈 제목이나 공백으로만 이루어진 제목을 받으면 오류를 던져 객체 생성을 중단합니다. 데이터를 저장할 때와 `getData()`로 제공할 때 `copyProjectData()`로 최상위 객체와 `techStacks` 배열을 각각 복사합니다. 호출자가 전달한 데이터나 카드용 복사본을 수정해도 객체 내부의 기술 스택이 유지됩니다. 현재 데이터 구조에 맞춘 얕은 복사여서, 중첩된 변경 가능 필드가 추가되면 그 필드의 복사 방식도 정해야 합니다.

## 실행 및 확인

Node.js 24 환경에서 레포의 `OOP_task` 폴더로 이동해 실행합니다.

```bash
npm ci
npm run dev
```

터미널에 표시된 주소를 브라우저에서 열고 상단의 **Projects**로 이동합니다. 개발 서버의 기본 주소를 사용하는 경우 `http://localhost:5173/OOP_Task/projects/`에서 바로 열 수 있습니다. `npm run build`로 `dist/`에 배포용 결과물을 만들 수 있습니다. GitHub Pages에 이 결과물을 게시할 경우 [Vite의 `base`](vite.config.ts)를 게시 경로에 맞춰 설정합니다.

| 확인 사례 | 입력 또는 조작 | 예상 결과 | 실제 결과 |
| --- | --- | --- | --- |
| 정상 필터 | 전체 목록에서 `CSS` 선택 | 웹 개발 1개, 게임 0개, UI 퍼블리싱 1개 | Chromium에서 카드 2개와 Games 섹션의 빈 결과 안내 확인 |
| 전체 복원 | `CSS`에서 `All technologies`로 변경 | 전체 6개가 기존 분류와 순서로 복원 | Chromium에서 분류별 카드 수 2·3·1과 기존 순서 확인 |
| 잘못된 제목 | `projectName`에 `""` 또는 공백만 전달 | 생성자가 오류를 던짐 | 두 입력 모두 `Project title cannot be blank.` 오류 확인 |
| 데이터 유지 | 생성자에 넘긴 배열과 `getData()`가 반환한 배열을 각각 변경 | 객체 내부 기술 스택과 조회 결과 유지 | 변경 후에도 `Python`은 `true`, 새로 넣은 `JavaScript`는 `false` 확인 |

`npm run build`와 `npm run lint`도 통과했습니다.

<details>
<summary>제목 검증과 데이터 복사 확인 명령</summary>

아래 명령을 `OOP_task` 폴더에서 실행합니다. 단언이 모두 통과하면 마지막에 `PASS`를 출력합니다.

```bash
node --input-type=module <<'NODE'
import assert from 'node:assert/strict';
import { Project } from './src/pages/Projects/Project.ts';

const source = {
    id: 0, projectName: 'Snake', techStacks: ['Python', 'Pygame'],
    preview: () => null, projectInfo: '', explanation: '', gitLink: '',
};
const project = new Project(source);
for (const projectName of ['', '   ']) {
    assert.throws(() => new Project({ ...source, projectName }), /title cannot be blank/);
}

source.techStacks.push('JavaScript');
project.getData().techStacks.splice(0);
assert.equal(project.usesTechnology('Python'), true);
assert.equal(project.usesTechnology('JavaScript'), false);
console.log('PASS');
NODE
```

</details>

## 스크린샷

| 변경 전 전체 목록 | CSS 필터 적용 | 전체 목록 복원 |
| --- | --- | --- |
| [![변경 전 프로젝트 6개](docs/screenshots/projects-before.png)](docs/screenshots/projects-before.png) | [![CSS 선택 후 프로젝트 2개와 게임 섹션 안내](docs/screenshots/projects-css-filter.png)](docs/screenshots/projects-css-filter.png) | [![필터 해제 후 프로젝트 6개](docs/screenshots/projects-all-restored.png)](docs/screenshots/projects-all-restored.png) |

<details>
<summary>핵심 코드 스크린샷</summary>

**`Project.ts`** · 제목 검증과 데이터 복사

![Project 클래스 소스 코드](docs/screenshots/code-project.png)

**`ProjectCatalog.ts`** · 분류별 프로젝트 보관과 공통 필터

![ProjectCatalog 클래스 소스 코드](docs/screenshots/code-project-catalog.png)

**`Projects.tsx`** · 선택 상태, 카탈로그 조회, 카드 표시

![Projects 컴포넌트의 핵심 코드 발췌](docs/screenshots/code-projects-filter.png)

</details>
