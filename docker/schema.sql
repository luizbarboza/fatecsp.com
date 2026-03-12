-- Schema da aplicação — roda após o GoTrue criar auth.users

-- 1. Professores
CREATE TABLE IF NOT EXISTS public.professores (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    nome TEXT NOT NULL,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 2. Cursos
CREATE TABLE IF NOT EXISTS public.cursos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    nome TEXT NOT NULL,
    descricao TEXT,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 3. Grades Curriculares
CREATE TABLE IF NOT EXISTS public.grades_curriculares (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    curso_id UUID REFERENCES public.cursos(id) ON DELETE CASCADE,
    turno TEXT CHECK (turno IN ('Manhã', 'Tarde', 'Noite', 'EaD')),
    titulo TEXT NOT NULL,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 4. Disciplinas
CREATE TABLE IF NOT EXISTS public.disciplinas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    nome TEXT NOT NULL,
    codigo TEXT NOT NULL,
    ementa TEXT,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 5. Grade-Disciplinas
CREATE TABLE IF NOT EXISTS public.grade_disciplinas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    grade_id UUID REFERENCES public.grades_curriculares(id) ON DELETE CASCADE,
    disciplina_id UUID REFERENCES public.disciplinas(id) ON DELETE CASCADE,
    semestre INT,
    UNIQUE(grade_id, disciplina_id)
);

-- 6. Ofertas das Disciplinas
CREATE TABLE IF NOT EXISTS public.ofertas_disciplinas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    grade_disciplina_id UUID REFERENCES public.grade_disciplinas(id) ON DELETE CASCADE,
    professor_id UUID REFERENCES public.professores(id) ON DELETE SET NULL,
    dia_semana INT CHECK (dia_semana BETWEEN 1 AND 7),
    horario_inicio TIME NOT NULL,
    horario_fim TIME NOT NULL,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 7. Admins (FK para auth.users criada pelo GoTrue)
CREATE TABLE IF NOT EXISTS public.membros_admins (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()),
    CONSTRAINT unique_user_admin UNIQUE (user_id)
);

-- RLS
ALTER TABLE public.professores        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cursos              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grades_curriculares ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.disciplinas         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grade_disciplinas   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ofertas_disciplinas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.membros_admins      ENABLE ROW LEVEL SECURITY;

-- Leitura pública
CREATE POLICY "Leitura pública de professores"      ON public.professores        FOR SELECT USING (true);
CREATE POLICY "Leitura pública de cursos"           ON public.cursos              FOR SELECT USING (true);
CREATE POLICY "Leitura pública de grades"           ON public.grades_curriculares FOR SELECT USING (true);
CREATE POLICY "Leitura pública de disciplinas"      ON public.disciplinas         FOR SELECT USING (true);
CREATE POLICY "Leitura pública de grade_disciplinas" ON public.grade_disciplinas  FOR SELECT USING (true);
CREATE POLICY "Leitura pública de ofertas"          ON public.ofertas_disciplinas FOR SELECT USING (true);

-- Função helper is_admin()
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.membros_admins WHERE user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Leitura/gestão de admins
CREATE POLICY "Leitura de admins restrita aos próprios membros admins"
ON public.membros_admins FOR SELECT TO authenticated USING (public.is_admin());

CREATE POLICY "Gerenciamento de admins restrito aos próprios membros admins"
ON public.membros_admins FOR ALL TO authenticated
USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Escrita restrita a admins
CREATE POLICY "Admins gerenciam professores"        ON public.professores        FOR ALL TO authenticated USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));
CREATE POLICY "Admins gerenciam cursos"             ON public.cursos              FOR ALL TO authenticated USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));
CREATE POLICY "Admins gerenciam grades"             ON public.grades_curriculares FOR ALL TO authenticated USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));
CREATE POLICY "Admins gerenciam disciplinas"        ON public.disciplinas         FOR ALL TO authenticated USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));
CREATE POLICY "Admins gerenciam grade_disciplinas"  ON public.grade_disciplinas   FOR ALL TO authenticated USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));
CREATE POLICY "Admins gerenciam ofertas"            ON public.ofertas_disciplinas FOR ALL TO authenticated USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));
