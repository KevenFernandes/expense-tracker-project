import { HomeContainer } from "@/src/components/HomeContainer";
import { HomeNavigation } from "@/src/components/HomeNavigation";

type AuthLayoutProps = {
  children: React.ReactNode;
};

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full max-w-7xl flex flex-col m-auto">
      <HomeNavigation />
      <HomeContainer>{children}</HomeContainer>
    </div>
  );
}
