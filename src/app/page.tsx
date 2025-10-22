import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold">
          Next.js 보일러플레이트
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          이제 여기서부터 시작하세요!
        </p>
        <Button>시작하기</Button>
      </div>
    </main>
  )
}
