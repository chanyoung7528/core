import { Button } from '@repo/ui';

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold">Next.js 15 + Turborepo</h1>
        <p className="text-center sm:text-left">터보레포와 Next.js 15로 구성된 모노레포입니다.</p>
        <Button>테스트 버튼</Button>
      </main>
    </div>
  );
}
