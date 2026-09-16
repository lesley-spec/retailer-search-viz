import { useRouteError, isRouteErrorResponse, Link } from "react-router";

export function ErrorBoundary() {
  const error = useRouteError();

  let message = "Something went wrong.";
  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "Page not found." : `${error.status} — ${error.statusText}`;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background gap-[16px] p-[32px]">
      <h2 className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground font-['Sarabun',sans-serif]">
        Oops!
      </h2>
      <p className="text-[length:var(--text-base)] text-muted-foreground font-['Sarabun',sans-serif] text-center max-w-[400px]">
        {message}
      </p>
      <Link
        to="/"
        className="mt-[8px] h-[40px] px-[24px] rounded-button bg-foreground text-primary-foreground flex items-center justify-center font-['Sarabun',sans-serif] text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] hover:opacity-90 transition-opacity"
      >
        Go Home
      </Link>
    </div>
  );
}
