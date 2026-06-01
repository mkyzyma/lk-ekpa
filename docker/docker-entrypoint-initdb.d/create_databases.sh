
set -e

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" <<-EOSQL
	CREATE DATABASE ekpa_book_export;
    CREATE DATABASE ekpa_book_persistent;
EOSQL
