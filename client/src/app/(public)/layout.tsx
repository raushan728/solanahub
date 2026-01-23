import PublicLayout from "@/components/layout/PublicLayout";
import FloatingShapes from "@/components/ui/FloatingShapes";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PublicLayout>
      <FloatingShapes />
      {children}
    </PublicLayout>
  );
}
