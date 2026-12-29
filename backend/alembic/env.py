from alembic import context
from app.core.config import Settings
from app.db.session import Base, make_engine


def migrate():
    with context.begin_transaction():
        context.run_migrations()


if context.is_offline_mode():
    context.configure(
        dialect_name="postgresql", target_metadata=Base.metadata, literal_binds=True
    )
    migrate()
else:
    engine = make_engine(Settings())
    with engine.connect() as connection:
        context.configure(connection=connection, target_metadata=Base.metadata)
        migrate()
    engine.dispose()
