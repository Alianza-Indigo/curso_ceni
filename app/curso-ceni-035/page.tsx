import { auth } from "@/auth";
import Landing from "@/components/Landing";

export const metadata = {
  title: "Curso CENI-035 · Academia",
  description: "Curso introductorio de neuroinclusión y NOM-035: 10 módulos, 17 horas, actividades y evaluación final.",
};

export default async function CursoLandingPage() {
  const session = await auth();
  return <Landing autenticado={Boolean(session?.user?.id)} />;
}
