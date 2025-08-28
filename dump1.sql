create table public.roles
(
    id  integer not null primary key,
    name varchar(50) not null 
);

alter table public.roles
    owner to "user";

create unique index uniq_name
    on roles (name);

INSERT INTO public.roles (id, name) VALUES (1, 'ROLE_ADMIN');
INSERT INTO public.roles (id, name) VALUES (2, 'ROLE_HR');
INSERT INTO public.roles (id, name) VALUES (3, 'ROLE_POLYGRAPHOLOGIST');
INSERT INTO public.roles (id, name) VALUES (4, 'ROLE_CURATOR');
INSERT INTO public.roles (id, name) VALUES (5, 'ROLE_SECURITY');

-- auto-generated definition
create table public.departments
(
    id   integer not null primary key,
	id_parent integer null,
    name varchar(255) not null
);

ALTER TABLE departments ADD CONSTRAINT fk_departments_parent FOREIGN KEY (id_parent) REFERENCES departments(id) ON DELETE SET NULL;

-- 1. Вставляем основные департаменты (у них id_parent = NULL)
INSERT INTO departments (id, id_parent, name) VALUES
                                                  (1, NULL, 'Департамент градостроительной политики города Москвы'),
                                                  (2, NULL, 'Департамент строительства города Москвы'),
                                                  (3, NULL, 'Департамент развития новых территорий города Москвы'),
                                                  (4, NULL, 'Комплекс городского хозяйства Москвы (КГХ)');

-- 2. Вставляем подведомственные организации для Департамента градостроительной политики (id_parent = 1)
INSERT INTO departments (id, id_parent, name) VALUES
                                                  (5, 1, 'ГАУ «Институт Генплана Москвы»'),
                                                  (6, 1, 'ГБУ «Объединенная дирекция по развитию улично-дорожной сети»'),
                                                  (7, 1, 'ГБУ «Мосстройразвитие»'),
                                                  (8, 1, 'ГКУ «Управление гражданского строительства»'),
                                                  (9, 1, 'ГАУ «Мосгорэкспертиза»'),
                                                  (10, 1, 'ООО "Цифролаб"'),
                                                  (11, 1, 'ГБУ "Мосстройинформ"');

-- 3. Вставляем подведомственные организации для Департамента строительства (id_parent = 2)
INSERT INTO departments (id, id_parent, name) VALUES
                                                  (12, 2, 'ГБУ «Главное управление государственного строительного надзора города Москвы»'),
                                                  (13, 2, 'ГБУ «Управление по реновации жилого фонда города Москвы»'),
                                                  (14, 2, 'ГБУ «Мосжилстройинспекция»'),
                                                  (15, 2, 'ГКУ «Дирекция по обеспечению деятельности государственных органов города Москвы»');

-- 4. Вставляем подведомственные организации для Департамента развития новых территорий (id_parent = 3)
INSERT INTO departments (id, id_parent, name) VALUES
                                                  (16, 3, 'ГБУ «Управление по обеспечению развития новых территорий города Москвы»'),
                                                  (17, 3, 'ГБУ «Дирекция по развитию транспортной инфраструктуры новых территорий»');

-- 5. Вставляем организации из Комплекса городского хозяйства (id_parent = 4)
INSERT INTO departments (id, id_parent, name) VALUES
                                                  (18, 4, 'ГБУ «Гормост»'),
                                                  (19, 4, 'ГБУ «Автомобильные дороги»'),
                                                  (20, 4, 'ГУП «Мосводосток»'),
                                                  (21, 4, 'ГБУ «Жилищник» (по районам)');


CREATE TABLE users (
   id SERIAL PRIMARY KEY,
   username VARCHAR(50) NOT NULL UNIQUE,
   password_hash VARCHAR(255) NOT NULL,
   full_name VARCHAR(100) NOT NULL,
   role INT NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
   email VARCHAR(100) NOT NULL UNIQUE,
   phone VARCHAR(20),
   department INT REFERENCES departments(id) ON DELETE RESTRICT,
   is_active BOOLEAN NOT NULL DEFAULT TRUE,
   created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
   updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
   availability JSON
);

-- Комментарии к таблице users
COMMENT ON TABLE users IS 'Таблица пользователей системы';

-- Комментарии к колонкам
COMMENT ON COLUMN users.id IS 'Уникальный идентификатор пользователя';
COMMENT ON COLUMN users.username IS 'Логин пользователя';
COMMENT ON COLUMN users.password_hash IS 'Хеш пароля пользователя';
COMMENT ON COLUMN users.full_name IS 'Полное имя пользователя';
COMMENT ON COLUMN users.role IS 'Роль пользователя (hr, polygraph, curator, security)';
COMMENT ON COLUMN users.email IS 'Электронная почта пользователя';
COMMENT ON COLUMN users.phone IS 'Телефон пользователя';
COMMENT ON COLUMN users.department IS 'Департамент пользователя';
COMMENT ON COLUMN users.is_active IS 'Флаг активности пользователя (TRUE - активен)';
COMMENT ON COLUMN users.created_at IS 'Дата и время создания учетной записи';
COMMENT ON COLUMN users.updated_at IS 'Дата и время последнего обновления учетной записи';

-- Триггер для обновления updated_at
CREATE OR REPLACE FUNCTION update_users_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_update_timestamp
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_users_timestamp();

INSERT INTO users (id, username, password_hash, full_name, role, email, phone, department, is_active, availability)
VALUES
    (1, 'admin',      '$2y$04$hK0WugFq0jRH9XAdQIrQs.SmAowCyhaGp/xVKw95.McrdBTeqgzeq', 'Администратор Системы', 1, 'admin@example.com', '+79990000001', 3, TRUE, '{}'::JSON),
    (2, 'hr_user',    '$2y$04$hK0WugFq0jRH9XAdQIrQs.SmAowCyhaGp/xVKw95.McrdBTeqgzeq', 'Иванова Мария Петровна', 2, 'hr@example.com', '+79990000002', 1, TRUE, '{}'::JSON),
    (3, 'poly_user1', '$2y$04$hK0WugFq0jRH9XAdQIrQs.SmAowCyhaGp/xVKw95.McrdBTeqgzeq', 'Сидоров Алексей Николаевич', 3, 'poly1@example.com', '+79990000003', 3, TRUE, '{
      "Понедельник": 2,
      "Вторник": 2,
      "Среда": 2,
      "Четверг": 1,
      "Пятница": 1
    }'::JSON),
    (4, 'poly_user2', '$2y$04$hK0WugFq0jRH9XAdQIrQs.SmAowCyhaGp/xVKw95.McrdBTeqgzeq', 'Кузнецова Ольга Владимировна', 3, 'poly2@example.com', '+79990000004', 3, TRUE, '{
      "Понедельник": 2,
      "Вторник": 2,
      "Среда": 2,
      "Четверг": 1,
      "Пятница": 1
    }'::JSON),
    (5, 'curator',    '$2y$04$hK0WugFq0jRH9XAdQIrQs.SmAowCyhaGp/xVKw95.McrdBTeqgzeq', 'Петров Николай Сергеевич', 4, 'curator@example.com', '+79990000005', 2, TRUE, '{}'::JSON);

create table p_priority
(
    id       serial
        primary key,
    id_user  integer             not null
        constraint unique_user_priority
            unique
        references users
            on delete cascade,
    priority integer default 100 not null
        constraint p_priority_priority_check
            check (priority = ANY (ARRAY [100, 200, 300])),
    mon      integer default 0,
    tue      integer default 0,
    wed      integer default 0,
    thu      integer default 0,
    fri      integer default 0,
    sat      integer default 0,
    sun      integer default 0
);

comment on table p_priority is 'Таблица приоритетов и расписания полиграфологов';
COMMENT ON TABLE public.p_priority IS 'Таблица приоритетов полиграфологов';
COMMENT ON COLUMN public.p_priority.id IS 'Уникальный идентификатор записи';
COMMENT ON COLUMN public.p_priority.id_user IS 'Ссылка на пользователя-полиграфолога';
COMMENT ON COLUMN public.p_priority.priority IS 'Уровень приоритета (100, 200 или 300)';
comment on column p_priority.mon is 'Доступность в понедельник';
comment on column p_priority.tue is 'Доступность во вторник';
comment on column p_priority.wed is 'Доступность в среду';
comment on column p_priority.thu is 'Доступность в четверг';
comment on column p_priority.fri is 'Доступность в пятницу';
comment on column p_priority.sat is 'Доступность в субботу';
comment on column p_priority.sun is 'Доступность в воскресенье';

INSERT INTO public.p_priority (id, id_user, priority, mon, tue, wed, thu, fri, sat, sun) VALUES (1, 3, 100, 2, 2, 2, 2, 2, 1, 0);
INSERT INTO public.p_priority (id, id_user, priority, mon, tue, wed, thu, fri, sat, sun) VALUES (2, 4, 200, 2, 2, 2, 2, 2, 1, 0);


-- candidates
CREATE TABLE candidates (
    id SERIAL PRIMARY KEY,
	fio_1 VARCHAR(100) NOT NULL,
	fio_2 VARCHAR(100) NOT NULL,
	fio_3 VARCHAR(100) default NULL,
    birthdate VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    resume_url TEXT,
    resume_file_path TEXT,
    created_by INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Комментарии к таблице candidates
COMMENT ON TABLE candidates IS 'Таблица кандидатов для полиграфических исследований';

-- Комментарии к колонкам
COMMENT ON COLUMN candidates.id IS 'Уникальный идентификатор кандидата';
COMMENT ON COLUMN candidates.fio_1 IS 'Полное имя кандидата';
COMMENT ON COLUMN candidates.fio_2 IS 'Полное имя кандидата';
COMMENT ON COLUMN candidates.fio_3 IS 'Полное имя кандидата';
COMMENT ON COLUMN candidates.birthdate IS 'Дата рождения кандидата';
COMMENT ON COLUMN candidates.email IS 'Электронная почта кандидата';
COMMENT ON COLUMN candidates.phone IS 'Телефон кандидата';
COMMENT ON COLUMN candidates.resume_url IS 'URL резюме кандидата';
COMMENT ON COLUMN candidates.resume_file_path IS 'Путь к файлу резюме кандидата';
COMMENT ON COLUMN candidates.created_by IS 'HR-специалист, создавший запись (ссылка на users.id)';
COMMENT ON COLUMN candidates.created_at IS 'Дата и время создания записи';
COMMENT ON COLUMN candidates.updated_at IS 'Дата и время последнего обновления записи';

-- Триггер для обновления updated_at
CREATE OR REPLACE FUNCTION update_candidates_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER candidates_update_timestamp
BEFORE UPDATE ON candidates
FOR EACH ROW
EXECUTE FUNCTION update_candidates_timestamp();

INSERT INTO public.candidates (fio_1, fio_2, fio_3, birthdate, email, phone, resume_url, created_by)
VALUES
    ('Иванов', 'Иван', 'Иванович', '1990-05-14', 'ivanov@example.com', '+79991112233', 'http://resume.com/ivanov', 2),
    ('Петрова', 'Анна', 'Сергеевна', '1995-09-21', 'petrova@example.com', '+79992223344', 'http://resume.com/petrova', 2),
    ('Сидоров',   'Павел',     'Алексеевич',   '1988-03-02', 'sidorov@example.com',   '+79993334455', 'http://resume.com/sidorov',   2),
    ('Кузнецова', 'Мария',     'Игоревна',     '1992-12-10', 'kuznetsova@example.com','+79994445566', 'http://resume.com/kuznetsova',2),
    ('Алексеев',  'Дмитрий',   'Петрович',     '1986-07-19', 'alekseev@example.com',  '+79995556677', 'http://resume.com/alekseev',  2),
    ('Орлова',    'Екатерина', 'Андреевна',    '1998-01-23', 'orlova@example.com',    '+79996667788', 'http://resume.com/orlova',    2),
    ('Морозов',   'Никита',    'Сергеевич',    '1993-11-05', 'morozov@example.com',   '+79997778899', 'http://resume.com/morozov',   2),
    ('Смирнова',  'Ольга',     'Викторовна',   '1991-04-30', 'smirnova@example.com',  '+79998889900', 'http://resume.com/smirnova',  2),
    ('Ершов',     'Алексей',   'Николаевич',   '1989-09-09', 'ershov@example.com',    '+79990001122', 'http://resume.com/ershov',    2),
    ('Григорьева','Татьяна',   'Михайловна',   '1994-06-17', 'grigorieva@example.com','+79990112233', 'http://resume.com/grigorieva',2);


CREATE TABLE time_slots (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    default_on BOOLEAN NOT NULL DEFAULT True
);

COMMENT ON TABLE time_slots IS 'Таблица записей с доступными слотами';
COMMENT ON COLUMN time_slots.id IS 'Уникальный идентификатор записи';
COMMENT ON COLUMN time_slots.title IS 'Название записи';
COMMENT ON COLUMN time_slots.default_on IS 'Включено по умолчанию (true/false)';

INSERT INTO public.time_slots (id, title, default_on) VALUES
  (1, '09:00-13:00', TRUE),
  (2, '10:00-14:00', TRUE),
  (3, '13:00-17:00', TRUE),
  (4, '14:00-18:00', TRUE),
  (5, '16:00-20:00', FALSE),
  (6, '9:00-18:00', TRUE);

-- ENUM-типы

CREATE TYPE examination_status AS ENUM ('scheduled', 'completed', 'canceled');
--CREATE TYPE time_slot AS ENUM ('9:00', '10:00', '14:00', '15:00', '16:00');
CREATE TYPE recommendation_type AS ENUM ('recommended','not recommended','there are risks');

CREATE TABLE examination_types (
   id SERIAL PRIMARY KEY,
   title VARCHAR(255) NOT NULL,
   default_on BOOLEAN NOT NULL DEFAULT TRUE,
   type_value VARCHAR(255) NOT NULL UNIQUE
);

COMMENT ON TABLE examination_types IS 'Таблица типов исследований';
COMMENT ON COLUMN examination_types.id IS 'Уникальный идентификатор типа исследования';
COMMENT ON COLUMN examination_types.title IS 'Название типа исследования';
COMMENT ON COLUMN examination_types.default_on IS 'Включено по умолчанию (true/false)';
COMMENT ON COLUMN examination_types.type_value IS 'Значение из перечисления examination_type';

INSERT INTO public.examination_types (title, type_value) VALUES
     ('Плановый', 'planned'),
     ('Входной', 'input'),
     ('Перевод', 'transition'),
     ('Служебное расследование', 'internal investigation');

-- Создаем таблицу типов рекомендаций
CREATE TABLE recommendation_types (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  default_on BOOLEAN NOT NULL DEFAULT TRUE,
  recommendation_value recommendation_type NOT NULL UNIQUE
);

-- Добавляем комментарии
COMMENT ON TABLE recommendation_types IS 'Таблица типов рекомендаций по результатам проверки';
COMMENT ON COLUMN recommendation_types.id IS 'Уникальный идентификатор типа рекомендации';
COMMENT ON COLUMN recommendation_types.title IS 'Название типа рекомендации';
COMMENT ON COLUMN recommendation_types.default_on IS 'Включено по умолчанию (true/false)';
COMMENT ON COLUMN recommendation_types.recommendation_value IS 'Значение из перечисления recommendation_type';

-- Заполняем таблицу значениями из ENUM
INSERT INTO recommendation_types (title, recommendation_value) VALUES
   ('Рекомендован', 'recommended'),
   ('Не рекомендован', 'not recommended'),
   ('Имеются риски', 'there are risks');

-- Таблица исследований (с time_slot_id вместо time_slot)
CREATE TABLE examinations (
    id SERIAL PRIMARY KEY,
    candidate INT NOT NULL REFERENCES candidates(id) ON DELETE CASCADE,
    examination_date DATE NOT NULL,
    time_slot INT NOT NULL REFERENCES time_slots(id) ON DELETE CASCADE,  -- Ссылка на time_slots
    examination_type_id INT NOT NULL REFERENCES examination_types(id) ON DELETE CASCADE,  -- Ссылка на examination_types
    polygraphist_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status examination_status NOT NULL DEFAULT 'scheduled', --'scheduled', 'completed', 'canceled'
    hr_specialist_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    -- Общие поля - для входного или для планового
    department INT NULL REFERENCES departments(id) ON DELETE SET NULL,
    unit VARCHAR(255),
    position VARCHAR(255),

    -- Для переходного
    to_department INT NULL REFERENCES departments(id) ON DELETE SET NULL,
    to_unit VARCHAR(255),
    to_position VARCHAR(255),

    -- Комментарии
	hr_comment TEXT,
    polygraph_comment TEXT,
    curator_comment TEXT,
    security_comment TEXT,
	
    recommendation_id INT Default NULL REFERENCES recommendation_types(id) ON DELETE RESTRICT,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
	updated_by INT NOT NULL REFERENCES users(id) ON DELETE CASCADE
);

COMMENT ON TABLE examinations IS 'Таблица для хранения информации о полиграфических исследованиях';

-- Общие поля
COMMENT ON COLUMN examinations.id IS 'Уникальный идентификатор исследования';
COMMENT ON COLUMN examinations.candidate IS 'Ссылка на кандидата в таблице candidates';
COMMENT ON COLUMN examinations.examination_date IS 'Дата проведения исследования';
COMMENT ON COLUMN examinations.time_slot IS 'Временной слот исследования (9:00, 10:00, 14:00, 15:00 или 16:00)';
COMMENT ON COLUMN examinations.polygraphist_id IS 'Идентификатор полиграфолога, проводящего исследование';
COMMENT ON COLUMN examinations.status IS 'Статус исследования: scheduled, completed, canceled';
COMMENT ON COLUMN examinations.hr_specialist_id IS 'Идентификатор HR-специалиста, создавшего запись';
COMMENT ON COLUMN examinations.examination_type_id IS 'Тип исследования: planned, input, transition';

-- Данные
COMMENT ON COLUMN examinations.department IS 'Департамент';
COMMENT ON COLUMN examinations.unit IS 'Отдел';
COMMENT ON COLUMN examinations.position IS 'Должность';

-- Переходное
COMMENT ON COLUMN examinations.to_department IS 'Для переходного исследования: департамент, в который переходит сотрудник';
COMMENT ON COLUMN examinations.to_unit IS 'Для переходного исследования: отдел, в который переходит сотрудник';
COMMENT ON COLUMN examinations.to_position IS 'Для переходного исследования: должность, на которую переходит сотрудник';

-- Комментарии
COMMENT ON COLUMN examinations.hr_comment IS 'Комментарий HR-специалиста';
COMMENT ON COLUMN examinations.polygraph_comment IS 'Комментарий полиграфолога после завершения исследования';
COMMENT ON COLUMN examinations.curator_comment IS 'Комментарий куратора';
COMMENT ON COLUMN examinations.security_comment IS 'Комментарий сотрудника службы безопасности';

-- Метки времени
COMMENT ON COLUMN examinations.created_at IS 'Дата и время создания записи';
COMMENT ON COLUMN examinations.updated_at IS 'Дата и время последнего обновления записи';
COMMENT ON COLUMN examinations.updated_by IS 'Кем было обновлено';

-- Триггер обновления updated_at
CREATE OR REPLACE FUNCTION update_examinations_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER examinations_update_timestamp
BEFORE UPDATE ON examinations
FOR EACH ROW
EXECUTE FUNCTION update_examinations_timestamp();

INSERT INTO public.examinations
(candidate, examination_date, time_slot, examination_type_id, polygraphist_id, status, hr_specialist_id, department, unit, position, to_department, to_unit, to_position, hr_comment, updated_by)
VALUES
    (1, '2025-08-20', 1, 2, 3, 'scheduled', 2, 1, 'Отдел кадров', 'Специалист по подбору', 2, 'Юридический отдел', 'Юрист', 'Проверка кандидата Иванова', 2),
    (2, '2025-08-21', 5, 1, 4, 'scheduled', 2, 1, 'Отдел кадров', 'Специалист по кадрам', 3, 'ООО Цифролаб', 'Аналитик', 'Проверка кандидата Петровой', 2),
    (3, '2025-08-22', 2, 1, 3, 'scheduled', 2,
     4, 'Разработка', 'Backend-разработчик', NULL, NULL, NULL, 'Плановое исследование Сидорова', 2),
    (4, '2025-08-22', 3, 3, 4, 'scheduled', 2, 9, 'Digital', 'SMM-менеджер', 7, 'B2B продажи', 'Менеджер по продажам', 'Переходное исследование Кузнецовой', 2),
    (5, '2025-08-23', 1, 2, 3, 'completed', 2, 1, 'Отдел кадров', 'Инспектор по кадрам', NULL, NULL, NULL, 'Входное исследование Алексеева', 2),
    (6, '2025-08-24', 4, 1, 4, 'canceled', 2, 11, 'Бухгалтерия', 'Бухгалтер', NULL, NULL, NULL, 'Отмена по болезни', 2),
    (7, '2025-08-25', 5, 3, 3, 'scheduled', 2, 3, 'Аналитика', 'Аналитик', 4, 'Тестирование (QA)', 'Инженер-тестировщик', 'Переход в ИТ-отдел', 2),
    (8, '2025-08-26', 2, 1, 4, 'scheduled', 2, 9, 'PR', 'PR-менеджер', NULL, NULL, NULL, 'Плановое исследование Смирновой', 2);


CREATE TABLE calendar_settings (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL,
    time_slot INT NOT NULL REFERENCES time_slots(id) ON DELETE CASCADE,
    is_available BOOLEAN NOT NULL DEFAULT TRUE,
    opened_by INT REFERENCES users(id) ON DELETE SET NULL,
    opened_for INT REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Комментарии к таблице calendar_settings
COMMENT ON TABLE calendar_settings IS 'Таблица настроек доступности временных слотов в календаре';

-- Комментарии к колонкам
COMMENT ON COLUMN calendar_settings.id IS 'Уникальный идентификатор записи';
COMMENT ON COLUMN calendar_settings.date IS 'Дата, к которой относится настройка';
COMMENT ON COLUMN calendar_settings.time_slot IS 'Временной слот';
COMMENT ON COLUMN calendar_settings.is_available IS 'Флаг доступности слота (TRUE - доступен, FALSE - недоступен)';
COMMENT ON COLUMN calendar_settings.opened_by IS 'Пользователь, который открыл слот 16:00 (ссылка на users.id)';
COMMENT ON COLUMN calendar_settings.opened_for IS 'HR-специалист, для которого открыт слот 16:00 (ссылка на users.id)';
COMMENT ON COLUMN calendar_settings.created_at IS 'Дата и время создания записи';
COMMENT ON COLUMN calendar_settings.updated_at IS 'Дата и время последнего обновления записи';

-- Создаем триггер для автоматического обновления updated_at
CREATE OR REPLACE FUNCTION update_calendar_settings_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER calendar_settings_update_timestamp
BEFORE UPDATE ON calendar_settings
FOR EACH ROW
EXECUTE FUNCTION update_calendar_settings_timestamp();

INSERT INTO public.calendar_settings (date, time_slot, is_available, opened_by, opened_for)
VALUES
    ('2025-08-20', 5, TRUE, 5, 2),
    ('2025-08-21', 1, TRUE, 1, 2); -- Admin открыл 09:00 общий

-- AUDIT
CREATE TABLE audit_log (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    action VARCHAR(50) NOT NULL,
    old_values JSONB,
    new_values JSONB,
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Для таблицы users
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_department ON users(department);

-- Для таблицы candidates
CREATE INDEX idx_candidates_email ON candidates(email);
CREATE INDEX idx_candidates_created_by ON candidates(created_by);
CREATE INDEX idx_candidates_phone ON candidates(phone);

-- Для таблицы examinations
CREATE INDEX idx_examinations_date ON examinations(examination_date);
CREATE INDEX idx_examinations_status ON examinations(status);
CREATE INDEX idx_examinations_polygraphist ON examinations(polygraphist_id);
CREATE INDEX idx_examinations_hr_specialist ON examinations(hr_specialist_id);
CREATE INDEX idx_examinations_candidate ON examinations(candidate);


CREATE TABLE available_records (
    id SERIAL PRIMARY KEY,
    id_department INT NULL REFERENCES departments(id) ON DELETE CASCADE,
    id_user INT NULL REFERENCES users(id) ON DELETE CASCADE,
    records_count INTEGER NOT NULL,
    
    -- Проверка, что только одно из полей id_department или id_user заполнено
    CONSTRAINT chk_department_or_user
        CHECK ( (id_department IS NULL) <> (id_user IS NULL) )
);

CREATE UNIQUE INDEX ux_avrec_department
    ON available_records(id_department)
    WHERE id_department IS NOT NULL;

CREATE UNIQUE INDEX ux_avrec_user
    ON available_records(id_user)
    WHERE id_user IS NOT NULL;

COMMENT ON TABLE available_records IS 'Таблица для хранения количества доступных записей, которые могут быть привязаны либо к отделу, либо к конкретному пользователю';

COMMENT ON COLUMN available_records.id IS 'Уникальный идентификатор записи (первичный ключ)';
COMMENT ON COLUMN available_records.id_department IS 'Идентификатор отдела (NULL если запись относится к конкретному пользователю)';
COMMENT ON COLUMN available_records.id_user IS 'Идентификатор пользователя (NULL если запись относится ко всему отделу)';
COMMENT ON COLUMN available_records.records_count IS 'Количество доступных записей (обязательное поле)';

COMMENT ON CONSTRAINT chk_department_or_user ON available_records IS 'Ограничение: только одно из полей id_department или id_user должно быть заполнено';
--COMMENT ON CONSTRAINT uniq_department ON available_records IS 'Уникальность: только одна запись на отдел';
--COMMENT ON CONSTRAINT uniq_user ON available_records IS 'Уникальность: только одна запись на пользователя';
INSERT INTO public.available_records (id_department, records_count) VALUES
    (1, 10);  -- 10 записей на HR отдел

INSERT INTO public.available_records (id_user, records_count) VALUES
    (2, 5);   -- 5 записей для HR специалиста (id 2)

--получаю список дней в которых задействованы все полиграфологи по всем слотам
CREATE OR REPLACE FUNCTION get_fully_busy_days()
    RETURNS TABLE (busy_day date)
    LANGUAGE sql
AS $$
WITH
    polygraphists AS (
        SELECT id
        FROM public.users
        WHERE role = 3 AND is_active = true
    ),

    polygraphist_count AS (
        SELECT COUNT(*) AS total FROM polygraphists
    ),

    occupied_slots AS (
        SELECT
            examination_date,
            time_slot,
            COUNT(DISTINCT polygraphist_id) AS busy_polygraphists
        FROM public.examinations
        GROUP BY examination_date, time_slot
    ),

    full_busy_slots AS (
        SELECT
            examination_date
        FROM occupied_slots, polygraphist_count
        WHERE busy_polygraphists = polygraphist_count.total
        GROUP BY examination_date
        HAVING COUNT(time_slot) = (SELECT COUNT(*) FROM public.time_slots)
    )

SELECT examination_date
FROM full_busy_slots;
$$;
-- получение всех занятых дней за период сегодня + 2 месяца
SELECT * FROM get_fully_busy_days();

create function pick_least_busy_polygraphist(_date date, _slot_id integer) returns integer
    language plpgsql
as
$$
DECLARE
    selected_id INT;
BEGIN
    SELECT u.id
    INTO selected_id
    FROM users u
             JOIN roles r
                  ON r.id = u.role
                      AND r.name = 'ROLE_POLYGRAPHOLOGIST'
             LEFT JOIN examinations e_taken
                       ON e_taken.polygraphist_id = u.id
                           AND e_taken.examination_date = _date
                           AND e_taken.time_slot = _slot_id
             LEFT JOIN p_priority pp
                       ON pp.id_user = u.id
    WHERE e_taken.id IS NULL
    GROUP BY u.id, COALESCE(pp.priority, 100)
    ORDER BY
        COALESCE(pp.priority, 100) ASC,
        (SELECT COUNT(*)
         FROM examinations e2
         WHERE e2.examination_date = _date
           AND e2.polygraphist_id = u.id) ASC
    LIMIT 1;

    IF selected_id IS NULL THEN
        RAISE EXCEPTION 'Нет доступного полиграфолога на %, slot_id=%', _date, _slot_id;
    END IF;

    RETURN selected_id;
END;
$$;

alter function pick_least_busy_polygraphist(date, integer) owner to "user";

--Триггер
CREATE OR REPLACE FUNCTION before_insert_examination()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.polygraphist_id IS NULL THEN
        NEW.polygraphist_id := pick_least_busy_polygraphist(NEW.examination_date, NEW.time_slot);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS auto_assign_polygraphist ON examinations;

CREATE TRIGGER auto_assign_polygraphist
BEFORE INSERT ON examinations
FOR EACH ROW
EXECUTE FUNCTION before_insert_examination();


-- Комментарии к таблице audit_log
COMMENT ON TABLE audit_log IS 'Таблица для аудит-логирования изменений в системе';

-- Комментарии к колонкам
COMMENT ON COLUMN audit_log.id IS 'Уникальный идентификатор записи лога';
COMMENT ON COLUMN audit_log.user_id IS 'Пользователь, совершивший действие (ссылка на users.id)';
COMMENT ON COLUMN audit_log.action IS 'Тип действия (create, update, delete и т.д.)';
COMMENT ON COLUMN audit_log.old_values IS 'Старые значения полей в формате JSON';
COMMENT ON COLUMN audit_log.new_values IS 'Новые значения полей в формате JSON';
COMMENT ON COLUMN audit_log.timestamp IS 'Дата и время регистрации действия';

-- Создаем индекс для ускорения поиска по логам
CREATE INDEX idx_audit_log_table_record ON audit_log(user_id, action);
CREATE INDEX idx_audit_log_timestamp ON audit_log(timestamp);
CREATE INDEX idx_audit_log_user_id ON audit_log(user_id);

CREATE TYPE slot_status AS ENUM ('pending', 'approved', 'rejected');
-- Создаем таблицу доступных слотов
CREATE TABLE available_slots (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    time_slot_id INT NOT NULL REFERENCES time_slots(id) ON DELETE CASCADE,
    available BOOLEAN NOT NULL DEFAULT TRUE,
    status slot_status DEFAULT NULL,
    
    -- Обеспечиваем уникальность комбинации пользователь-дата-время
    CONSTRAINT unique_user_slot UNIQUE (user_id, date, time_slot_id)
);

-- Добавляем комментарии к таблице и полям
COMMENT ON TABLE available_slots IS 'Таблица доступных временных слотов полиграфологов';
COMMENT ON COLUMN available_slots.id IS 'Уникальный идентификатор записи';
COMMENT ON COLUMN available_slots.user_id IS 'Ссылка на hr-специалиста';
COMMENT ON COLUMN available_slots.date IS 'Дата доступного слота';
COMMENT ON COLUMN available_slots.time_slot_id IS 'Ссылка на временной слот';
COMMENT ON COLUMN available_slots.available IS 'Флаг доступности слота (по умолчанию true)';

INSERT INTO public.available_slots (user_id, date, time_slot_id, available, status) VALUES
    (3, '2025-08-20', 1, TRUE, null),
    (4, '2025-08-20', 2, TRUE, null),
    (3, '2025-08-21', 5, TRUE, null);

-- Создание функции для получения доступных слотов для hr-специалиста с назначением полиграфолога на каждый слот каждого дня текущего месяца начиная с сегодняшнего дня
CREATE OR REPLACE FUNCTION get_available_slots(hr_user_id INT)
    RETURNS TABLE (
                      examination_date DATE,
                      time_slot INT,
                      polygraphist_id INT,
                      available_record INT
                  ) AS $$
BEGIN
    RETURN QUERY
        WITH calendar AS (
            SELECT d::date AS examination_date, ts.id AS time_slot
            FROM generate_series(
                                 current_date,  -- сегодня
                                 (date_trunc('month', current_date) + interval '1 month - 1 day')::date,  -- последний день месяца
                                 interval '1 day'
                 ) d
                     CROSS JOIN public.time_slots ts
        ),
             polygraphist_availability AS (
                 SELECT
                     sub.polygraphist_id,
                     sub.role,
                     sub.priority,
                     sub.examination_date,
                     sub.time_slot,
                     sub.daily_capacity
                 FROM (
                          SELECT
                              u.id AS polygraphist_id,
                              u.role,
                              p.priority,
                              d::date AS examination_date,
                              ts.id AS time_slot,
                              CASE EXTRACT(DOW FROM d)
                                  WHEN 0 THEN p.sun
                                  WHEN 1 THEN p.mon
                                  WHEN 2 THEN p.tue
                                  WHEN 3 THEN p.wed
                                  WHEN 4 THEN p.thu
                                  WHEN 5 THEN p.fri
                                  WHEN 6 THEN p.sat
                                  END AS daily_capacity,
                              ROW_NUMBER() OVER (
                                  PARTITION BY d::date, ts.id
                                  ORDER BY p.priority ASC, u.id
                                  ) AS rn
                          FROM generate_series(
                                               current_date,
                                               (date_trunc('month', current_date) + interval '1 month - 1 day')::date,
                                               interval '1 day'
                               ) d
                                   CROSS JOIN public.time_slots ts
                                   JOIN public.users u ON u.role = 3 AND u.is_active = true
                                   JOIN public.p_priority p ON u.id = p.id_user
                      ) sub
                 WHERE sub.rn = 1

             ),
             used_capacity AS (
                 SELECT
                     e.polygraphist_id,
                     e.examination_date,
                     COUNT(*) AS used_count
                 FROM public.examinations e
                 GROUP BY e.polygraphist_id, e.examination_date
             ),
             adjusted_capacity AS (
                 SELECT
                     pa.examination_date,
                     pa.time_slot,
                     pa.polygraphist_id,
                     pa.priority,
                     GREATEST(
                             pa.daily_capacity - COALESCE(uc.used_count, 0),
                             0
                     ) AS remaining_capacity
                 FROM polygraphist_availability pa
                          LEFT JOIN used_capacity uc
                                    ON pa.polygraphist_id = uc.polygraphist_id
                                        AND pa.examination_date = uc.examination_date
             ),
             expanded_capacity AS (
                 SELECT
                     ac.examination_date,
                     ac.time_slot,
                     ac.polygraphist_id,
                     ac.priority,
                     1 AS cap_num
                 FROM adjusted_capacity ac
                 WHERE ac.remaining_capacity > 0
             ),
             ranked_choices AS (
                 SELECT
                     ec.examination_date,
                     ec.time_slot,
                     ec.polygraphist_id,
                     ROW_NUMBER() OVER (
                         PARTITION BY ec.examination_date, ec.time_slot
                         ORDER BY ec.priority ASC, ec.polygraphist_id
                         ) AS rn
                 FROM expanded_capacity ec
             ),
             current_hr AS (
                 SELECT u.id, u.department
                 FROM public.users u
                          JOIN public.roles r ON r.id = u.role
                 WHERE u.id = hr_user_id
                   AND r.name = 'ROLE_HR'
             ),
             hr_limit AS (
                 SELECT ar.records_count
                 FROM available_records ar
                          JOIN current_hr h ON (
                     (ar.id_user = h.id)
                         OR (ar.id_department = h.department AND ar.id_user IS NULL)
                     )
                 ORDER BY ar.id_user NULLS LAST
                 LIMIT 1
             ),
             hr_usage AS (
                 SELECT
                     DATE_TRUNC('week', e.examination_date)::date AS week_start,
                     COUNT(*) AS used_count
                 FROM public.examinations e
                          JOIN current_hr h ON e.hr_specialist_id = h.id
                 GROUP BY DATE_TRUNC('week', e.examination_date)
             ),
             available_weeks AS (
                 SELECT
                     DATE_TRUNC('week', gs)::date AS week_start,
                     COALESCE(u.used_count, 0) AS used_count,
                     l.records_count
                 FROM generate_series(
                                      current_date,  -- сегодня
                                      (date_trunc('month', current_date) + interval '1 month - 1 day')::date,  -- последний день месяца
                                      interval '1 day'
                      ) gs
                          CROSS JOIN hr_limit l
                          LEFT JOIN hr_usage u ON u.week_start = DATE_TRUNC('week', gs)::date
             )
        SELECT DISTINCT rc.examination_date,
                        rc.time_slot,
                        rc.polygraphist_id,
                        (w.records_count - w.used_count)::int as available_record
        FROM ranked_choices rc
                 JOIN available_weeks w
                      ON DATE_TRUNC('week', rc.examination_date)::date = w.week_start
        WHERE rc.rn = 1
        ORDER BY rc.examination_date, rc.time_slot;
END;
$$ LANGUAGE plpgsql;

-- SELECT * FROM get_available_slots(2); -- пример вызова