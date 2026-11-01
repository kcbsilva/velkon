import { Suspense } from "react";
import ContatoClient from "./ContatoClient";

export default function ContatoPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="h-40 animate-pulse rounded-3xl bg-gray-100" />
        </div>
      }
    >
      <ContatoClient />
    </Suspense>
  );
}
