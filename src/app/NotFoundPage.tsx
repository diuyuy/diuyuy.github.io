import { Link } from "react-router";
import Container from "../components/Container";

type NotFoundPageProps = {
  message?: string;
};

export default function NotFoundPage({
  message = "요청하신 페이지를 찾을 수 없습니다.",
}: NotFoundPageProps) {
  return (
    <main className="flex min-h-svh items-center pt-header">
      <Container>
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">{message}</h1>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 font-mono text-sm text-fg-muted transition-colors hover:text-accent"
        >
          <span aria-hidden>←</span>
          홈으로 돌아가기
        </Link>
      </Container>
    </main>
  );
}
