-- 1. Professores (Modelagem simples, apenas o nome)
CREATE TABLE public.professores (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    nome TEXT NOT NULL,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 2. Cursos (Ex: Análise e Desenvolvimento de Sistemas)
CREATE TABLE public.cursos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    nome TEXT NOT NULL,
    descricao TEXT,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE public.grades_curriculares (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    curso_id UUID REFERENCES public.cursos(id) ON DELETE CASCADE,
    turno TEXT CHECK (turno IN ('Manhã', 'Tarde', 'Noite', 'EaD')),
    titulo TEXT NOT NULL, -- Ex: 'ADS - Diurno (6 Semestres)', 'ADS - Noturno (8 Semestres)'
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 3. Disciplinas (A ementa fica atrelada à disciplina)
CREATE TABLE public.disciplinas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    nome TEXT NOT NULL,
    ementa TEXT,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE public.grade_disciplinas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    grade_id UUID REFERENCES public.grades_curriculares(id) ON DELETE CASCADE,
    disciplina_id UUID REFERENCES public.disciplinas(id) ON DELETE CASCADE,
    semestre INT, -- Pode ser NULL se for eletiva/extracurricular
    UNIQUE(grade_id, disciplina_id) -- Impede que a mesma matéria seja inserida duas vezes na mesma grade
);

-- 4. Ofertas das Disciplinas (Onde definimos turno, horário e professor)
CREATE TABLE public.ofertas_disciplinas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    grade_disciplina_id UUID REFERENCES public.grade_disciplinas(id) ON DELETE CASCADE,
    professor_id UUID REFERENCES public.professores(id) ON DELETE SET NULL,
    dia_semana INT CHECK (dia_semana BETWEEN 1 AND 7), -- 1 = Domingo, 2 = Segunda...
    horario_inicio TIME NOT NULL,
    horario_fim TIME NOT NULL,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE public.membros_admins (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()),
    CONSTRAINT unique_user_admin UNIQUE (user_id) -- Impede que o mesmo usuário seja inserido duas vezes
);


-- Habilitar RLS em todas as tabelas
ALTER TABLE public.professores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cursos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grades_curriculares ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.disciplinas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grade_disciplinas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ofertas_disciplinas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.membros_admins ENABLE ROW LEVEL SECURITY;

-- POLÍTICAS DE LEITURA (Públicas - para o site exibir os dados)
CREATE POLICY "Leitura pública de professores permitida para todos" 
ON public.professores FOR SELECT USING (true);

CREATE POLICY "Leitura pública de cursos permitida para todos" 
ON public.cursos FOR SELECT USING (true);

CREATE POLICY "Leitura pública de grades permitida para todos" 
ON public.grades_curriculares FOR SELECT USING (true);

CREATE POLICY "Leitura pública de disciplinas permitida para todos" 
ON public.disciplinas FOR SELECT USING (true);

CREATE POLICY "Leitura pública de grade_disciplinas permitida para todos" 
ON public.grade_disciplinas FOR SELECT USING (true);

CREATE POLICY "Leitura pública de ofertas permitida para todos" 
ON public.ofertas_disciplinas FOR SELECT USING (true);

-- Cria uma função que verifica se o usuário autenticado atual é um admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 
    FROM public.membros_admins 
    WHERE user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Permite que os membros admins vejam quem são os outros administradores
CREATE POLICY "Leitura de admins restrita aos próprios membros admins" 
ON public.membros_admins FOR SELECT TO authenticated
USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));

-- Permite que membros admins possam promover outros usuários a admin (ou remover)
CREATE POLICY "Gerenciamento de admins restrito aos próprios membros admins" 
ON public.membros_admins FOR ALL TO authenticated
USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));

-- POLÍTICAS DE ESCRITA (Apenas para membros admins)
-- (Repita este padrão para as outras tabelas conforme necessário)
CREATE POLICY "Membros admins podem gerenciar professores" 
ON public.professores FOR ALL TO authenticated 
USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));

CREATE POLICY "Membros admins podem gerenciar cursos" 
ON public.cursos FOR ALL TO authenticated 
USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));

CREATE POLICY "Membros admins podem gerenciar grades" 
ON public.grades_curriculares FOR ALL TO authenticated 
USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));

CREATE POLICY "Membros admins podem gerenciar disciplinas" 
ON public.disciplinas FOR ALL TO authenticated 
USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));

CREATE POLICY "Membros admins podem gerenciar grade_disciplinas" 
ON public.grade_disciplinas FOR ALL TO authenticated 
USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));

CREATE POLICY "Membros admins podem gerenciar ofertas" 
ON public.ofertas_disciplinas FOR ALL TO authenticated 
USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));