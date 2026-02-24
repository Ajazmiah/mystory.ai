export default function LoadingComponent({loadingText}:{loadingText:string}) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-100 via-purple-100 to-pink-100 flex flex-col items-center justify-center px-4">
        {/* Spinner */}
        <div className="w-12 h-12 rounded-full border-4 border-purple-300 border-t-purple-600 animate-spin" />
  
        {/* Text */}
        <p className="mt-4 text-sm sm:text-base text-slate-700 text-center max-w-sm">
          We&apos;re {`${loadingText}`}… ✨
        </p>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 text-center max-w-xs">
          This can take a few moments while our story genie thinks of the perfect adventure.
        </p>
      </div>
    );
  }
  