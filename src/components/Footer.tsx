export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-accent rounded flex items-center justify-center">
            <div className="w-3 h-3 bg-bg rounded-sm rotate-45" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">AETHER AI</span>
        </div>

        <div className="flex gap-8 text-sm text-white/40">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
        </div>

        <p className="text-sm text-white/20">
          © {new Date().getFullYear()} Aether AI Implementation Group. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
