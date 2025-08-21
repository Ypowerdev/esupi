ПРИМЕРЫ ЗАПРОСОВ

HR — видит только свободные слоты + свои записи
-- Свободные слоты для записи (в calendar_settings)
SELECT cs.date, cs.time_slot
FROM calendar_settings AS cs
         JOIN time_slots AS ts ON ts.id = cs.time_slot
WHERE cs.is_available = TRUE
  AND (ts.title <> '16:00' OR cs.opened_for = :user_id);

-- Свои записи в календаре
SELECT *
FROM examinations
WHERE hr_specialist_id = :user_id;

Polygraph — видит только свои исследования
SELECT *
FROM examinations
WHERE polygraphist_id = :user_id;

Curator — видит всё
Security — видит всё + комментарии
SELECT *
FROM examinations;





