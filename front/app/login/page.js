import LoginForm from "./login-form";

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const accountCreated = params?.created === "1";

  return <LoginForm accountCreated={accountCreated} />;
}
