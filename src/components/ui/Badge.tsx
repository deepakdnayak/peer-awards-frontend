const variants: Record<string, string> = {
  approved: 'bg-green-100 text-green-700 border border-green-300',
  pending: 'bg-yellow-100 text-yellow-700 border border-yellow-300',
  rejected: 'bg-red-100 text-red-700 border border-red-300',
  active: 'bg-blue-100 text-blue-700 border border-blue-300',
  admin: 'bg-purple-100 text-purple-700 border border-purple-300',
  student: 'bg-pink-100 text-pink-700 border border-pink-300',
};

export default function Badge({ label, variant }: { label: string; variant: string }) {
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${variants[variant] ?? 'bg-gray-100 text-gray-600'}`}>
      {label}
    </span>
  );
}