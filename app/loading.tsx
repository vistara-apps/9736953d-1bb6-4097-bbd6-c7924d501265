export default function Loading() {
  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-full animate-pulse mb-4 mx-auto"></div>
        <p className="text-gray-400">Loading HedgeHound AI...</p>
      </div>
    </div>
  );
}
