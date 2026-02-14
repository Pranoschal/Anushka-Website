export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-t from-primary to-background py-24">
      {/* Decorative elements */}
      <div className="absolute top-0 left-20 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-10 w-32 h-32 bg-muted/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
        {/* Hearts decoration */}
        <div className="flex justify-center gap-4 mb-8">
          <svg className="w-8 h-8 text-white animate-bounce" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
          </svg>
          <svg className="w-8 h-8 text-white animate-bounce" style={{ animationDelay: '0.1s' }} fill="currentColor" viewBox="0 0 20 20">
            <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
          </svg>
          <svg className="w-8 h-8 text-white animate-bounce" style={{ animationDelay: '0.2s' }} fill="currentColor" viewBox="0 0 20 20">
            <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
          </svg>
        </div>

        <div className="space-y-6">
          <h3 className="heading-serif text-4xl md:text-5xl text-white text-balance leading-tight">
            Forever starts today
          </h3>

          <p className="text-white/90 text-lg font-serif max-w-2xl mx-auto leading-relaxed">
            Thank you for being my greatest adventure, my home, and my love.
            <br />
            Here's to our story—and to all the pages yet to be written.
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-4 py-8">
            <div className="h-1 w-12 bg-white/30 rounded-full" />
            <div className="w-3 h-3 bg-white rounded-full" />
            <div className="h-1 w-12 bg-white/30 rounded-full" />
          </div>

          {/* Signature */}
          <div className="space-y-2 pt-4">
            <p className="text-white/80 text-lg font-serif italic">
              With all my love,
            </p>
            <p className="heading-serif text-3xl text-white">
              Pranoschal ❤️
            </p>
          </div>

          {/* Date */}
          <p className="text-white/70 text-sm font-serif pt-6">
            Valentine's Day 2026
          </p>
        </div>

        {/* Bottom decorative line */}
        <div className="mt-16 pt-8 border-t border-white/20">
          <p className="text-white/60 text-xs font-serif">
            A love letter to Anushka • Forever yours
          </p>
        </div>
      </div>
    </footer>
  );
}
