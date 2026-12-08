-- Legt die Beispieldatenbanken musikschule und firma in PostgreSQL an und laedt Schema und Daten.
--
-- Mit Docker fuehrt das postgres-Image diese Datei beim ersten Start selbst aus.
-- Ohne Docker, im entpackten Paketordner:   psql -U postgres -f init/postgres.sql
-- (\ir liest die Dateien relativ zu diesem Skript, der Aufrufordner ist also egal.
-- Die Skripte sind UTF-8; \encoding nach jedem \connect stellt den Client darauf ein.)

\set ON_ERROR_STOP on

CREATE DATABASE musikschule;
\connect musikschule
\encoding UTF8
\ir musikschule/schema.pg.sql
\ir musikschule/seed.sql

CREATE DATABASE firma;
\connect firma
\encoding UTF8
\ir firma/schema.pg.sql
\ir firma/seed.sql
