import psycopg2
import os

def get_db_connection():
    conn = psycopg2.connect(
        host=os.getenv('DB_HOST', 'localhost'),
        port=os.getenv('DB_PORT', '5432'),
        database=os.getenv('DB_NAME', 'library'),
        user=os.getenv('DB_USER', 'ada'),
        password=os.getenv('DB_PASSWORD', 'rgung')
    )
    return conn

def execute_query(query, params=None, fetch=False):
    conn = None
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute(query, params or ())
        
        if fetch:
            if query.strip().upper().startswith('SELECT'):
                result = cursor.fetchall()
            else:
                result = cursor.fetchone()
        else:
            result = None
            
        if not query.strip().upper().startswith('SELECT'):
            conn.commit()
            
        cursor.close()
        
        return result
            
    except Exception as e:
        if conn:
            conn.rollback()
        raise e
    finally:
        if conn:
            conn.close()