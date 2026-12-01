import { StoryBanner } from "@/widgets/StoryBanner";

export default function BooksLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <StoryBanner />
    </>
  );
}
