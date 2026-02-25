-- =====================================================
-- DFuolingo Seed Data — Quechua Chanka
-- 3 Units, 5 Lessons, ~20 Exercises
-- =====================================================

-- UNITS
INSERT INTO public.units (id, title_es, title_qu, description, icon, theme_color, order_index) VALUES
  ('a1b2c3d4-0001-4000-8000-000000000001', 'Saludos', 'Napaykuna', 'Aprende los saludos básicos en Quechua Chanka', '👋', '#58CC02', 1),
  ('a1b2c3d4-0002-4000-8000-000000000002', 'Familia', 'Ayllu', 'Conoce los nombres de los miembros de la familia', '👨‍👩‍👧‍👦', '#CE82FF', 2),
  ('a1b2c3d4-0003-4000-8000-000000000003', 'Animales', 'Uywakuna', 'Aprende los nombres de los animales', '🐾', '#FF9600', 3);

-- LESSONS — Unit 1: Saludos
INSERT INTO public.lessons (id, unit_id, title_es, title_qu, order_index, xp_reward) VALUES
  ('b1b2c3d4-0001-4000-8000-000000000001', 'a1b2c3d4-0001-4000-8000-000000000001', 'Hola y Adiós', 'Napaykunawan hukkunawan', 1, 10),
  ('b1b2c3d4-0002-4000-8000-000000000002', 'a1b2c3d4-0001-4000-8000-000000000001', '¿Cómo estás?', 'Imaynallan?', 2, 10);

-- LESSONS — Unit 2: Familia
INSERT INTO public.lessons (id, unit_id, title_es, title_qu, order_index, xp_reward) VALUES
  ('b1b2c3d4-0003-4000-8000-000000000003', 'a1b2c3d4-0002-4000-8000-000000000002', 'Padres y Hermanos', 'Taytamamawan wawqipanawan', 1, 15);

-- LESSONS — Unit 3: Animales
INSERT INTO public.lessons (id, unit_id, title_es, title_qu, order_index, xp_reward) VALUES
  ('b1b2c3d4-0004-4000-8000-000000000004', 'a1b2c3d4-0003-4000-8000-000000000003', 'Animales domésticos', 'Wasi uywakuna', 1, 15),
  ('b1b2c3d4-0005-4000-8000-000000000005', 'a1b2c3d4-0003-4000-8000-000000000003', 'Animales salvajes', 'Salqa uywakuna', 2, 15);

-- =====================================================
-- EXERCISES — Lesson 1: Hola y Adiós
-- =====================================================
INSERT INTO public.exercises (id, lesson_id, type, prompt, correct_answer, options, order_index) VALUES
  -- Translate: Quechua → Español
  ('c1000001-0001-4000-8000-000000000001', 'b1b2c3d4-0001-4000-8000-000000000001', 'translate',
   '{"text": "Allillanchu", "language": "qu", "instruction": "Traduce esta frase al español"}'::jsonb,
   '{"text": "¿Cómo estás?"}'::jsonb,
   '["¿Cómo estás?", "Buenos días", "Adiós", "Gracias"]'::jsonb, 1),

  -- Translate: Español → Quechua
  ('c1000001-0002-4000-8000-000000000002', 'b1b2c3d4-0001-4000-8000-000000000001', 'translate',
   '{"text": "Hola", "language": "es", "instruction": "Traduce esta palabra al Quechua"}'::jsonb,
   '{"text": "Rimaykullayki"}'::jsonb,
   '["Rimaykullayki", "Tupananchiskama", "Añay", "Allin punchaw"]'::jsonb, 2),

  -- Match pairs
  ('c1000001-0003-4000-8000-000000000003', 'b1b2c3d4-0001-4000-8000-000000000001', 'match_pairs',
   '{"instruction": "Empareja las palabras en Quechua con su significado en español"}'::jsonb,
   '{"pairs": [["Rimaykullayki", "Hola"], ["Tupananchiskama", "Hasta luego"], ["Allin punchaw", "Buenos días"], ["Allin tuta", "Buenas noches"]]}'::jsonb,
   NULL, 3),

  -- Translate another
  ('c1000001-0004-4000-8000-000000000004', 'b1b2c3d4-0001-4000-8000-000000000001', 'translate',
   '{"text": "Tupananchiskama", "language": "qu", "instruction": "Traduce esta frase al español"}'::jsonb,
   '{"text": "Hasta luego"}'::jsonb,
   '["Hasta luego", "Buenas noches", "Hola", "¿Cómo estás?"]'::jsonb, 4);

-- =====================================================
-- EXERCISES — Lesson 2: ¿Cómo estás?
-- =====================================================
INSERT INTO public.exercises (id, lesson_id, type, prompt, correct_answer, options, order_index) VALUES
  ('c1000002-0001-4000-8000-000000000001', 'b1b2c3d4-0002-4000-8000-000000000002', 'translate',
   '{"text": "Allillanmi", "language": "qu", "instruction": "Traduce esta frase al español"}'::jsonb,
   '{"text": "Estoy bien"}'::jsonb,
   '["Estoy bien", "Estoy mal", "No sé", "Gracias"]'::jsonb, 1),

  ('c1000002-0002-4000-8000-000000000002', 'b1b2c3d4-0002-4000-8000-000000000002', 'translate',
   '{"text": "Gracias", "language": "es", "instruction": "Traduce esta palabra al Quechua"}'::jsonb,
   '{"text": "Añay"}'::jsonb,
   '["Añay", "Allin", "Mana", "Arí"]'::jsonb, 2),

  ('c1000002-0003-4000-8000-000000000003', 'b1b2c3d4-0002-4000-8000-000000000002', 'match_pairs',
   '{"instruction": "Empareja las expresiones"}'::jsonb,
   '{"pairs": [["Allillanmi", "Estoy bien"], ["Manan allillanchu", "No estoy bien"], ["Añay", "Gracias"], ["Arí", "Sí"]]}'::jsonb,
   NULL, 3),

  ('c1000002-0004-4000-8000-000000000004', 'b1b2c3d4-0002-4000-8000-000000000002', 'fill_blank',
   '{"sentence": "_____ punchaw", "hint": "Buenos (días)", "language": "qu"}'::jsonb,
   '{"text": "Allin"}'::jsonb,
   '["Allin", "Mana", "Añay", "Arí"]'::jsonb, 4);

-- =====================================================
-- EXERCISES — Lesson 3: Padres y Hermanos
-- =====================================================
INSERT INTO public.exercises (id, lesson_id, type, prompt, correct_answer, options, order_index) VALUES
  ('c1000003-0001-4000-8000-000000000001', 'b1b2c3d4-0003-4000-8000-000000000003', 'translate',
   '{"text": "Mamay", "language": "qu", "instruction": "Traduce esta palabra al español"}'::jsonb,
   '{"text": "Mi mamá"}'::jsonb,
   '["Mi mamá", "Mi papá", "Mi hermano", "Mi hermana"]'::jsonb, 1),

  ('c1000003-0002-4000-8000-000000000002', 'b1b2c3d4-0003-4000-8000-000000000003', 'translate',
   '{"text": "Mi papá", "language": "es", "instruction": "Traduce al Quechua"}'::jsonb,
   '{"text": "Taytay"}'::jsonb,
   '["Taytay", "Mamay", "Wawqiy", "Panay"]'::jsonb, 2),

  ('c1000003-0003-4000-8000-000000000003', 'b1b2c3d4-0003-4000-8000-000000000003', 'match_pairs',
   '{"instruction": "Empareja los miembros de la familia"}'::jsonb,
   '{"pairs": [["Mamay", "Mi mamá"], ["Taytay", "Mi papá"], ["Wawqiy", "Mi hermano"], ["Panay", "Mi hermana"]]}'::jsonb,
   NULL, 3),

  ('c1000003-0004-4000-8000-000000000004', 'b1b2c3d4-0003-4000-8000-000000000003', 'translate',
   '{"text": "Wawqiy", "language": "qu", "instruction": "Traduce esta palabra al español"}'::jsonb,
   '{"text": "Mi hermano"}'::jsonb,
   '["Mi hermano", "Mi hermana", "Mi mamá", "Mi abuelo"]'::jsonb, 4);

-- =====================================================
-- EXERCISES — Lesson 4: Animales domésticos
-- =====================================================
INSERT INTO public.exercises (id, lesson_id, type, prompt, correct_answer, options, order_index) VALUES
  ('c1000004-0001-4000-8000-000000000001', 'b1b2c3d4-0004-4000-8000-000000000004', 'translate',
   '{"text": "Allqu", "language": "qu", "instruction": "Traduce esta palabra al español"}'::jsonb,
   '{"text": "Perro"}'::jsonb,
   '["Perro", "Gato", "Gallina", "Vaca"]'::jsonb, 1),

  ('c1000004-0002-4000-8000-000000000002', 'b1b2c3d4-0004-4000-8000-000000000004', 'translate',
   '{"text": "Gato", "language": "es", "instruction": "Traduce al Quechua"}'::jsonb,
   '{"text": "Michi"}'::jsonb,
   '["Michi", "Allqu", "Wallpa", "Waka"]'::jsonb, 2),

  ('c1000004-0003-4000-8000-000000000003', 'b1b2c3d4-0004-4000-8000-000000000004', 'match_pairs',
   '{"instruction": "Empareja los animales domésticos"}'::jsonb,
   '{"pairs": [["Allqu", "Perro"], ["Michi", "Gato"], ["Wallpa", "Gallina"], ["Waka", "Vaca"]]}'::jsonb,
   NULL, 3),

  ('c1000004-0004-4000-8000-000000000004', 'b1b2c3d4-0004-4000-8000-000000000004', 'fill_blank',
   '{"sentence": "Huk _____ tiyan wasiypi", "hint": "Un ___ hay en mi casa (perro)", "language": "qu"}'::jsonb,
   '{"text": "allqu"}'::jsonb,
   '["allqu", "michi", "wallpa", "waka"]'::jsonb, 4);

-- =====================================================
-- EXERCISES — Lesson 5: Animales salvajes
-- =====================================================
INSERT INTO public.exercises (id, lesson_id, type, prompt, correct_answer, options, order_index) VALUES
  ('c1000005-0001-4000-8000-000000000001', 'b1b2c3d4-0005-4000-8000-000000000005', 'translate',
   '{"text": "Kuntur", "language": "qu", "instruction": "Traduce esta palabra al español"}'::jsonb,
   '{"text": "Cóndor"}'::jsonb,
   '["Cóndor", "Puma", "Serpiente", "Llama"]'::jsonb, 1),

  ('c1000005-0002-4000-8000-000000000002', 'b1b2c3d4-0005-4000-8000-000000000005', 'translate',
   '{"text": "Puma", "language": "es", "instruction": "Traduce al Quechua"}'::jsonb,
   '{"text": "Puma"}'::jsonb,
   '["Puma", "Kuntur", "Amaru", "Llama"]'::jsonb, 2),

  ('c1000005-0003-4000-8000-000000000003', 'b1b2c3d4-0005-4000-8000-000000000005', 'match_pairs',
   '{"instruction": "Empareja los animales salvajes"}'::jsonb,
   '{"pairs": [["Kuntur", "Cóndor"], ["Puma", "Puma"], ["Amaru", "Serpiente"], ["Llama", "Llama"]]}'::jsonb,
   NULL, 3),

  ('c1000005-0004-4000-8000-000000000004', 'b1b2c3d4-0005-4000-8000-000000000005', 'translate',
   '{"text": "Amaru", "language": "qu", "instruction": "Traduce esta palabra al español"}'::jsonb,
   '{"text": "Serpiente"}'::jsonb,
   '["Serpiente", "Cóndor", "Puma", "Llama"]'::jsonb, 4);

-- =====================================================
-- ACHIEVEMENTS
-- =====================================================
INSERT INTO public.achievements (id, name, description, icon, condition_type, condition_value) VALUES
  ('d1000001-0001-4000-8000-000000000001', 'Primer Paso', 'Completa tu primera lección', '🌱', 'lessons_completed', 1),
  ('d1000001-0002-4000-8000-000000000002', 'Estudiante Dedicado', 'Completa 5 lecciones', '📖', 'lessons_completed', 5),
  ('d1000001-0003-4000-8000-000000000003', 'Racha de 3 días', 'Mantén una racha de 3 días', '🔥', 'streak_days', 3),
  ('d1000001-0004-4000-8000-000000000004', 'Racha de 7 días', 'Mantén una racha de 7 días', '💪', 'streak_days', 7),
  ('d1000001-0005-4000-8000-000000000005', 'Puntuación Perfecta', 'Obtén 100% en una lección', '⭐', 'perfect_score', 1),
  ('d1000001-0006-4000-8000-000000000006', 'Centurión', 'Acumula 100 XP', '💯', 'xp_total', 100),
  ('d1000001-0007-4000-8000-000000000007', 'Maestro Quechua', 'Acumula 500 XP', '🏆', 'xp_total', 500);
