import Image from "next/image";

const Footer = () => {
  return (
    <footer className="border-t border-[var(--color-border)] py-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center text-sm text-[var(--color-text-muted)]">
        <p className="sm:text-left flex items-center justify-center sm:justify-start gap-2">
          <Image
            src="/images/logo/pipcam_icon.png"
            alt="PiP Cam"
            width={18}
            height={18}
            className="w-[18px] h-[18px] rounded-sm"
          />
          <span>
            &copy; {new Date().getFullYear()}{" "}
            <a
              href="https://github.com/silv4b/pip-cam"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-primary)] font-bold hover:opacity-80 transition-opacity duration-[140ms]"
            >
              PiP Cam
            </a>{" "}
            &middot;{" "}
            <a
              href="https://github.com/silv4b/pip-cam/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-text-strong)] transition-colors duration-[140ms]"
            >
              Licença MIT
            </a>
          </span>
        </p>

        <p className="sm:text-right">
          <a
            href="https://github.com/silv4b"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-primary)] hover:underline transition-colors duration-[140ms]"
          >
            @silv4b
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
