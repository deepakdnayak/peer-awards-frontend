export default function LoadingSpinner({ text = 'Loading...' }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <div className="text-5xl animate-bounce">🎉</div>
      <p className="text-purple-600 font-bold text-lg">{text}</p>
    </div>
  );
}