import { useAtom } from 'jotai';
import toast from 'react-hot-toast';
import { countAtom } from '@/atoms/app.atom';
import { auth } from '@/config/firebase';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [count, setCount] = useAtom(countAtom);

  const handleToast = () => {
    toast.success('Everything is wired up and working!');
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-50 p-6">
      <div className="w-full max-w-md rounded-xl border border-border bg-white p-6 shadow-sm space-y-5">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">
            Frontend Starter
          </h1>
          <p className="text-sm text-muted-foreground">
            React + Tailwind + shadcn + Jotai + Firebase + Hot Toast
          </p>
        </div>

        <div className="rounded-lg bg-zinc-50 border border-border p-4 space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Jotai Count Atom</span>
            <span className="font-mono font-medium">{count}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Firebase Auth</span>
            <span className="font-mono text-xs">
              {auth ? 'Initialized' : 'Missing .env keys'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setCount((c) => c + 1)}>
            Increment Atom
          </Button>
          <Button variant="outline" onClick={handleToast}>
            Show Toast
          </Button>
        </div>
      </div>
    </main>
  );
}
