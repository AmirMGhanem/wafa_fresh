from typing import Generator

from sqlalchemy import create_engine
from sqlalchemy.exc import OperationalError
from sqlalchemy.orm import sessionmaker, Session


engine = create_engine("mysql+pymysql://root:@localhost:3306/wafa_be", pool_pre_ping=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)



def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        try:
            db.close()
        except OperationalError as e:
            print(f"[get_db] Failed to close session: {e}")

def get_engine():
    return engine
