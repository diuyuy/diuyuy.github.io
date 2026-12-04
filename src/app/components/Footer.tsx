import { PROFILE } from "../data/profile";
import Container from "../../components/Container";

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <Container className="flex items-center justify-between font-mono text-xs text-fg-subtle">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
        <p>Built with React & TailwindCSS</p>
      </Container>
    </footer>
  );
}
