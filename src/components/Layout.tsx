import { Navbar } from "~/components/Navbar";
import { Footer } from "~/components/Footer";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[1320px] flex-col px-5 sm:px-10 lg:px-16">
      <Navbar />
      <main className="flex flex-1 flex-col justify-center">{children}</main>
      <Footer />
    </div>
  );
}
