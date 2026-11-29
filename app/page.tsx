import { auth } from "@/auth";
import SelectorCursos from "@/components/SelectorCursos";
import { cursos } from "@/lib/data/cursos";
import { obtenerProgreso } from "@/lib/progreso-server";

export default async function Home() {
  const session = await auth();
  if (!session?.user?.id) {
    return <SelectorCursos cursos={cursos.map((curso) => ({ curso, total: curso.modulos.length }))} autenticado={false} />;
  }

  const userId = session.user.id;
  const cursosConProgreso = await Promise.all(
    cursos.map(async (curso) => {
      const progreso = await obtenerProgreso(userId, curso.modulos, curso.id);
      const completados = curso.modulos.filter((m) =>
        progreso.modulosCompletados.includes(m.id)
      ).length;
      return { curso, completados, total: curso.modulos.length };
    })
  );

  return <SelectorCursos cursos={cursosConProgreso} autenticado />;
}
