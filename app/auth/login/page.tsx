import { LoginForm } from "@/components/login-form";
import { Suspense } from "react";

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Suspense fallback={
          <div className="flex flex-col gap-6">
            <div className="h-[400px] w-full animate-pulse rounded-lg bg-muted" />
          </div>
        }>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
