import { LoginForm } from "@/components/site/login-form";
import Logo from "@/components/site/logo";

const page = () => {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted">
      <div className="flex w-full max-w-sm flex-col gap-6">
          <Logo />
        <LoginForm />
      </div>
    </div>
  );
};

export default page;
