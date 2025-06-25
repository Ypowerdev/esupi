<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250619115130 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE appointments_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE available_slots_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE calendar_days_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE candidate_results_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE candidates_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE department_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE logs_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE notifications_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE roles_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE statistics_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE sub_depts_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE time_slots_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE user_access_log_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE SEQUENCE users_id_seq INCREMENT BY 1 MINVALUE 1 START 1
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE appointments (id INT NOT NULL, candidate_id INT DEFAULT NULL, slot_id INT DEFAULT NULL, created_by INT DEFAULT NULL, status VARCHAR(255) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_6A41727A91BD8781 ON appointments (candidate_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_6A41727A59E5119C ON appointments (slot_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_6A41727ADE12AB56 ON appointments (created_by)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE available_slots (id INT NOT NULL, calendar_day_id INT NOT NULL, time_slot_id INT NOT NULL, polygraphologist_id INT DEFAULT NULL, is_open BOOLEAN DEFAULT true NOT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_E31F5C97A3A4597A ON available_slots (calendar_day_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_E31F5C97D62B0FA ON available_slots (time_slot_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_E31F5C97A9214CEF ON available_slots (polygraphologist_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE calendar_days (id INT NOT NULL, date DATE NOT NULL, is_working_day BOOLEAN DEFAULT true NOT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE UNIQUE INDEX UNIQ_B9727F32AA9E377A ON calendar_days (date)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE candidate_results (id INT NOT NULL, candidate_id INT NOT NULL, polygraphologist_id INT DEFAULT NULL, result VARCHAR(255) NOT NULL, report_text TEXT DEFAULT NULL, report_file_path VARCHAR(255) DEFAULT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_107249B591BD8781 ON candidate_results (candidate_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_107249B5A9214CEF ON candidate_results (polygraphologist_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE candidates (id INT NOT NULL, department_id INT DEFAULT NULL, sub_depts_id INT DEFAULT NULL, created_by INT DEFAULT NULL, first_name VARCHAR(255) NOT NULL, second_name VARCHAR(255) NOT NULL, middle_name VARCHAR(255) DEFAULT NULL, phone VARCHAR(255) DEFAULT NULL, email VARCHAR(255) DEFAULT NULL, birth_date DATE DEFAULT NULL, resume_path VARCHAR(255) DEFAULT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_6A77F80CAE80F5DF ON candidates (department_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_6A77F80CB558A4AD ON candidates (sub_depts_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_6A77F80CDE12AB56 ON candidates (created_by)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE department (id INT NOT NULL, name VARCHAR(255) NOT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE logs (id INT NOT NULL, user_id INT DEFAULT NULL, action VARCHAR(100) NOT NULL, target_type VARCHAR(50) DEFAULT NULL, target_id INT DEFAULT NULL, timestamp TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_F08FC65CA76ED395 ON logs (user_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE notifications (id INT NOT NULL, user_id INT NOT NULL, message TEXT NOT NULL, sent_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, type VARCHAR(255) NOT NULL, status VARCHAR(255) NOT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_6000B0D3A76ED395 ON notifications (user_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE roles (id INT NOT NULL, name VARCHAR(50) NOT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE UNIQUE INDEX UNIQ_B63E2EC75E237E06 ON roles (name)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE statistics (id INT NOT NULL, entity_type VARCHAR(255) NOT NULL, entity_id INT NOT NULL, period DATE NOT NULL, stat_key TEXT NOT NULL, stat_value NUMERIC(20, 6) NOT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE sub_depts (id INT NOT NULL, department_id INT NOT NULL, name VARCHAR(255) NOT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_9C82B13CAE80F5DF ON sub_depts (department_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE time_slots (id INT NOT NULL, label TEXT NOT NULL, start_time TIME(0) WITHOUT TIME ZONE NOT NULL, end_time TIME(0) WITHOUT TIME ZONE NOT NULL, default_open BOOLEAN DEFAULT true NOT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE user_access_log (id INT NOT NULL, user_id INT NOT NULL, login_time TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, ip_address TEXT DEFAULT NULL, user_agent TEXT DEFAULT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_4818F3FCA76ED395 ON user_access_log (user_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE users (id INT NOT NULL, department_id INT DEFAULT NULL, sub_depts_id INT DEFAULT NULL, username TEXT NOT NULL, email TEXT NOT NULL, full_name TEXT NOT NULL, password_hash TEXT NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE UNIQUE INDEX UNIQ_1483A5E9F85E0677 ON users (username)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE UNIQUE INDEX UNIQ_1483A5E9E7927C74 ON users (email)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_1483A5E9AE80F5DF ON users (department_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_1483A5E9B558A4AD ON users (sub_depts_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE user_roles (user_id INT NOT NULL, role_id INT NOT NULL, PRIMARY KEY(user_id, role_id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_54FCD59FA76ED395 ON user_roles (user_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_54FCD59FD60322AC ON user_roles (role_id)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TABLE messenger_messages (id BIGSERIAL NOT NULL, body TEXT NOT NULL, headers TEXT NOT NULL, queue_name VARCHAR(190) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, available_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, delivered_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL, PRIMARY KEY(id))
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_75EA56E0FB7336F0 ON messenger_messages (queue_name)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_75EA56E0E3BD61CE ON messenger_messages (available_at)
        SQL);
        $this->addSql(<<<'SQL'
            CREATE INDEX IDX_75EA56E016BA31DB ON messenger_messages (delivered_at)
        SQL);
        $this->addSql(<<<'SQL'
            COMMENT ON COLUMN messenger_messages.created_at IS '(DC2Type:datetime_immutable)'
        SQL);
        $this->addSql(<<<'SQL'
            COMMENT ON COLUMN messenger_messages.available_at IS '(DC2Type:datetime_immutable)'
        SQL);
        $this->addSql(<<<'SQL'
            COMMENT ON COLUMN messenger_messages.delivered_at IS '(DC2Type:datetime_immutable)'
        SQL);
        $this->addSql(<<<'SQL'
            CREATE OR REPLACE FUNCTION notify_messenger_messages() RETURNS TRIGGER AS $$
                BEGIN
                    PERFORM pg_notify('messenger_messages', NEW.queue_name::text);
                    RETURN NEW;
                END;
            $$ LANGUAGE plpgsql;
        SQL);
        $this->addSql(<<<'SQL'
            DROP TRIGGER IF EXISTS notify_trigger ON messenger_messages;
        SQL);
        $this->addSql(<<<'SQL'
            CREATE TRIGGER notify_trigger AFTER INSERT OR UPDATE ON messenger_messages FOR EACH ROW EXECUTE PROCEDURE notify_messenger_messages();
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE appointments ADD CONSTRAINT FK_6A41727A91BD8781 FOREIGN KEY (candidate_id) REFERENCES candidates (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE appointments ADD CONSTRAINT FK_6A41727A59E5119C FOREIGN KEY (slot_id) REFERENCES available_slots (id) NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE appointments ADD CONSTRAINT FK_6A41727ADE12AB56 FOREIGN KEY (created_by) REFERENCES users (id) NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE available_slots ADD CONSTRAINT FK_E31F5C97A3A4597A FOREIGN KEY (calendar_day_id) REFERENCES calendar_days (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE available_slots ADD CONSTRAINT FK_E31F5C97D62B0FA FOREIGN KEY (time_slot_id) REFERENCES time_slots (id) NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE available_slots ADD CONSTRAINT FK_E31F5C97A9214CEF FOREIGN KEY (polygraphologist_id) REFERENCES users (id) NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE candidate_results ADD CONSTRAINT FK_107249B591BD8781 FOREIGN KEY (candidate_id) REFERENCES candidates (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE candidate_results ADD CONSTRAINT FK_107249B5A9214CEF FOREIGN KEY (polygraphologist_id) REFERENCES users (id) NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE candidates ADD CONSTRAINT FK_6A77F80CAE80F5DF FOREIGN KEY (department_id) REFERENCES department (id) NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE candidates ADD CONSTRAINT FK_6A77F80CB558A4AD FOREIGN KEY (sub_depts_id) REFERENCES sub_depts (id) NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE candidates ADD CONSTRAINT FK_6A77F80CDE12AB56 FOREIGN KEY (created_by) REFERENCES users (id) NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE logs ADD CONSTRAINT FK_F08FC65CA76ED395 FOREIGN KEY (user_id) REFERENCES users (id) NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE notifications ADD CONSTRAINT FK_6000B0D3A76ED395 FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE sub_depts ADD CONSTRAINT FK_9C82B13CAE80F5DF FOREIGN KEY (department_id) REFERENCES department (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE user_access_log ADD CONSTRAINT FK_4818F3FCA76ED395 FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE users ADD CONSTRAINT FK_1483A5E9AE80F5DF FOREIGN KEY (department_id) REFERENCES department (id) NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE users ADD CONSTRAINT FK_1483A5E9B558A4AD FOREIGN KEY (sub_depts_id) REFERENCES sub_depts (id) NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE user_roles ADD CONSTRAINT FK_54FCD59FA76ED395 FOREIGN KEY (user_id) REFERENCES users (id) NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE user_roles ADD CONSTRAINT FK_54FCD59FD60322AC FOREIGN KEY (role_id) REFERENCES roles (id) NOT DEFERRABLE INITIALLY IMMEDIATE
        SQL);
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql(<<<'SQL'
            CREATE SCHEMA public
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE appointments_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE available_slots_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE calendar_days_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE candidate_results_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE candidates_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE department_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE logs_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE notifications_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE roles_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE statistics_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE sub_depts_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE time_slots_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE user_access_log_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            DROP SEQUENCE users_id_seq CASCADE
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE appointments DROP CONSTRAINT FK_6A41727A91BD8781
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE appointments DROP CONSTRAINT FK_6A41727A59E5119C
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE appointments DROP CONSTRAINT FK_6A41727ADE12AB56
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE available_slots DROP CONSTRAINT FK_E31F5C97A3A4597A
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE available_slots DROP CONSTRAINT FK_E31F5C97D62B0FA
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE available_slots DROP CONSTRAINT FK_E31F5C97A9214CEF
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE candidate_results DROP CONSTRAINT FK_107249B591BD8781
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE candidate_results DROP CONSTRAINT FK_107249B5A9214CEF
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE candidates DROP CONSTRAINT FK_6A77F80CAE80F5DF
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE candidates DROP CONSTRAINT FK_6A77F80CB558A4AD
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE candidates DROP CONSTRAINT FK_6A77F80CDE12AB56
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE logs DROP CONSTRAINT FK_F08FC65CA76ED395
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE notifications DROP CONSTRAINT FK_6000B0D3A76ED395
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE sub_depts DROP CONSTRAINT FK_9C82B13CAE80F5DF
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE user_access_log DROP CONSTRAINT FK_4818F3FCA76ED395
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE users DROP CONSTRAINT FK_1483A5E9AE80F5DF
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE users DROP CONSTRAINT FK_1483A5E9B558A4AD
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE user_roles DROP CONSTRAINT FK_54FCD59FA76ED395
        SQL);
        $this->addSql(<<<'SQL'
            ALTER TABLE user_roles DROP CONSTRAINT FK_54FCD59FD60322AC
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE appointments
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE available_slots
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE calendar_days
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE candidate_results
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE candidates
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE department
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE logs
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE notifications
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE roles
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE statistics
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE sub_depts
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE time_slots
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE user_access_log
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE users
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE user_roles
        SQL);
        $this->addSql(<<<'SQL'
            DROP TABLE messenger_messages
        SQL);
    }
}
