import { PageTransition } from "@/components/ui/page-transition";

export default function GuestTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}
