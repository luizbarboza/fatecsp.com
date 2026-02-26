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

-- 3. Disciplinas (A ementa fica atrelada à disciplina)
CREATE TABLE public.disciplinas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    curso_id UUID REFERENCES public.cursos(id) ON DELETE CASCADE,
    nome TEXT NOT NULL,
    ementa TEXT,
    semestre INT, -- Ex: 1 para 1º semestre
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 4. Ofertas das Disciplinas (Onde definimos turno, horário e professor)
CREATE TABLE public.ofertas_disciplinas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    disciplina_id UUID REFERENCES public.disciplinas(id) ON DELETE CASCADE,
    professor_id UUID REFERENCES public.professores(id) ON DELETE SET NULL,
    turno TEXT CHECK (turno IN ('Manhã', 'Tarde', 'Noite', 'EaD')),
    dia_semana INT CHECK (dia_semana BETWEEN 1 AND 7), -- 1 = Domingo, 2 = Segunda...
    horario_inicio TIME NOT NULL,
    horario_fim TIME NOT NULL,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);


-- Habilitar RLS em todas as tabelas
ALTER TABLE public.professores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cursos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.disciplinas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ofertas_disciplinas ENABLE ROW LEVEL SECURITY;

-- POLÍTICAS DE LEITURA (Públicas - para o site exibir os dados)
CREATE POLICY "Leitura pública de professores permitida para todos" 
ON public.professores FOR SELECT USING (true);

CREATE POLICY "Leitura pública de cursos permitida para todos" 
ON public.cursos FOR SELECT USING (true);

CREATE POLICY "Leitura pública de disciplinas permitida para todos" 
ON public.disciplinas FOR SELECT USING (true);

CREATE POLICY "Leitura pública de ofertas permitida para todos" 
ON public.ofertas_disciplinas FOR SELECT USING (true);

-- POLÍTICAS DE ESCRITA (Apenas para membros admins)
-- (Repita este padrão para as outras tabelas conforme necessário)
CREATE POLICY "Membros admins podem gerenciar professores" 
ON public.professores FOR ALL TO authenticated 
USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));

CREATE POLICY "Membros admins podem gerenciar cursos" 
ON public.cursos FOR ALL TO authenticated 
USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));

CREATE POLICY "Membros admins podem gerenciar disciplinas" 
ON public.disciplinas FOR ALL TO authenticated 
USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));

CREATE POLICY "Membros admins podem gerenciar ofertas" 
ON public.ofertas_disciplinas FOR ALL TO authenticated 
USING (auth.uid() IN (SELECT user_id FROM public.membros_admins));