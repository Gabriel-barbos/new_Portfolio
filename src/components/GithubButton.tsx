import { Github } from "lucide-react";

interface GitHubButtonProps {
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  children: React.ReactNode;
}

const BUTTON_CLASS =
  "group/github relative px-4 py-2 h-12 w-36 bg-gradient-to-r from-[#24292e] to-[#1c2027] text-white rounded-[1.75rem] border border-[#30363d] overflow-hidden flex items-center justify-center font-medium text-sm transition-all duration-300 hover:border-[#404950] hover:shadow-lg hover:shadow-[#24292e]/30 hover:scale-[1.02] active:scale-[0.98] cursor-pointer";

const ButtonInner = ({ children }: { children: React.ReactNode }) => (
  <>
    {/* Brilho animado */}
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/github:translate-x-full transition-transform duration-700" />

    {/* Conteúdo do botão */}
    <div className="relative flex items-center justify-center gap-2">
      <Github className="h-4 w-4 transition-transform duration-300 group-hover/github:rotate-12" />
      {children}
    </div>

    {/* Pulse no hover */}
    <div className="absolute inset-0 rounded-[1.75rem] bg-white/5 scale-0 group-hover/github:scale-100 transition-transform duration-300 opacity-0 group-hover/github:opacity-100" />
  </>
);

const GitHubButton = ({ href, onClick, children }: GitHubButtonProps) => {
  if (!href) {
    return (
      <button type="button" onClick={onClick} className={BUTTON_CLASS}>
        <ButtonInner>{children}</ButtonInner>
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={BUTTON_CLASS}
    >
      <ButtonInner>{children}</ButtonInner>
    </a>
  );
};

export default GitHubButton;
