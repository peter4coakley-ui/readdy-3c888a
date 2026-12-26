import ReviewFunnel from './components/ReviewFunnel';
import { useSeo } from '@/hooks/useSeo';

export default function ReviewPage() {
  useSeo({
    title: 'Leave a Review | Pacific Mobile Detailing Honolulu, O\u2019ahu',
    description:
      'How was your mobile detailing experience with Pacific Mobile Detailing? Share your feedback and leave us a Google review to help other O\u2019ahu car owners.',
    path: '/review',
  });

  return (
    <div className="min-h-screen bg-background-950 font-sans text-foreground-100 flex flex-col relative overflow-hidden">
      {/* Ambient teal/orange glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-primary-500/10 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-40 right-0 w-[500px] h-[400px] rounded-full bg-accent-500/10 blur-3xl"></div>

      <main className="relative flex-1 flex items-center justify-center px-6 md:px-10 py-16 md:py-24">
        <ReviewFunnel />
      </main>
    </div>
  );
}