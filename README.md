# Next.js 보일러플레이트

Next.js 14 + TypeScript + Tailwind CSS 기반의 프로젝트 템플릿입니다.

## 📦 포함된 기술 스택

- ⚛️ **Next.js 14** (App Router)
- 🔷 **TypeScript**
- 🎨 **Tailwind CSS**
- 📦 기본 UI 컴포넌트 (Button, Input)
- 🛠️ 유틸 함수 (cn)

## 🚀 시작하기

### 1. 프로젝트 복사
```bash
# 원하는 폴더명으로 복사
cp -r my-nextjs-template my-new-project
cd my-new-project
```

### 2. 패키지 설치
```bash
npm install
```

### 3. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 열기

## 📁 폴더 구조

```
my-nextjs-template/
├── src/
│   ├── app/              # Next.js 페이지 (App Router)
│   │   ├── layout.tsx    # 루트 레이아웃
│   │   ├── page.tsx      # 홈페이지
│   │   └── globals.css   # 전역 스타일
│   ├── components/       # React 컴포넌트
│   │   └── ui/           # 재사용 가능한 UI 컴포넌트
│   │       ├── button.tsx
│   │       └── input.tsx
│   ├── lib/              # 유틸 함수
│   │   └── utils.ts
│   └── types/            # TypeScript 타입 정의
│       └── index.ts
├── package.json
├── next.config.js        # Next.js 설정 (JS 버전, 호환성 최적화)
├── tailwind.config.ts
└── tsconfig.json
```

## 🔧 사용 가능한 명령어

```bash
npm run dev      # 개발 서버 실행
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 실행
npm run lint     # 린트 검사
```

## 📝 다음 단계

1. **페이지 추가**: `src/app/` 폴더에 새 폴더를 만들어 페이지 추가
2. **컴포넌트 추가**: `src/components/` 폴더에 컴포넌트 추가
3. **API 라우트**: `src/app/api/` 폴더에 API 엔드포인트 추가
4. **환경 변수**: `.env.example`을 `.env.local`로 복사하고 값 설정

## 💡 팁

- `@/` 경로 별칭을 사용하여 `src/` 폴더를 참조할 수 있습니다
  - 예: `import { Button } from '@/components/ui/button'`
- `cn()` 함수로 Tailwind 클래스를 쉽게 결합할 수 있습니다
  - 예: `cn('px-2 py-1', className)`

## 🎨 UI 컴포넌트 사용 예시

```tsx
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function Example() {
  return (
    <div>
      <Input placeholder="이메일 입력" />
      <Button variant="default">제출</Button>
      <Button variant="outline">취소</Button>
    </div>
  )
}
```

## 🐛 트러블슈팅

### `next.config.ts` 에러가 발생하는 경우
이 보일러플레이트는 호환성을 위해 `next.config.js`를 사용합니다. Next.js 14와 완벽하게 호환됩니다.

### GitHub에서 사용하기
```bash
# 1. Clone
git clone https://github.com/내아이디/my-nextjs-template 새프로젝트
cd 새프로젝트

# 2. Git 연결 끊기 (원본과 분리)
rm -rf .git

# 3. 새 프로젝트로 시작
npm install
npm run dev
```

---

**이제 바로 시작하세요! 🚀**
