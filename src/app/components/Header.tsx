import { Link, useLocation, useNavigate } from "react-router";
import { PROFILE } from "../data/profile";
import { SECTIONS, scrollToSection, type SectionId } from "../data/sections";
import Container from "../../components/Container";

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === "/";

  const handleNavigate = (id: SectionId) => {
    if (isHome) {
      scrollToSection(id);
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-header border-b border-border/60 bg-bg/70 backdrop-blur-md">
      <Container className="flex h-full items-center justify-between">
        <Link
          to="/"
          onClick={() =>
            isHome && window.scrollTo({ top: 0, behavior: "smooth" })
          }
          className="font-mono text-sm font-semibold tracking-tight text-fg transition-colors hover:text-accent"
        >
          {PROFILE.name}
          <span className="text-accent">.</span>
        </Link>

        <nav>
          <ul className="flex items-center gap-1 sm:gap-2">
            {SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => handleNavigate(id)}
                  className="rounded-md px-2 py-1.5 text-sm text-fg-muted transition-colors hover:bg-surface hover:text-fg sm:px-3"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
