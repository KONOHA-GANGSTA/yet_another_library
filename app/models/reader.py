from app.models.database import execute_query

class Reader:
    @staticmethod
    def get_all_with_active_books():
        query = """
            SELECT 
                r.reader_id,
                r.first_name,
                r.last_name,
                r.email,
                r.registration_date,
                b.book_id,
                b.title
            FROM readers r
            LEFT JOIN book_loans bl ON r.reader_id = bl.reader_id AND bl.return_date IS NULL
            LEFT JOIN books b ON bl.book_id = b.book_id
            ORDER BY r.reader_id, b.title
        """
        result = execute_query(query, fetch=True)
        return result or []
    
    @staticmethod
    def search_by_last_name(last_name_query):
        query = """
            SELECT 
                r.reader_id,
                r.first_name,
                r.last_name,
                r.email,
                r.registration_date,
                b.book_id,
                b.title
            FROM readers r
            LEFT JOIN book_loans bl ON r.reader_id = bl.reader_id AND bl.return_date IS NULL
            LEFT JOIN books b ON bl.book_id = b.book_id
            WHERE LOWER(r.last_name) LIKE LOWER(%s)
            ORDER BY r.reader_id, b.title
        """
    
        search_pattern = f"%{last_name_query}%"
        result = execute_query(query, (search_pattern,), fetch=True)
        return result or []
    

    
    @staticmethod
    def create(first_name, last_name, email=None):
        query = """
            INSERT INTO readers (first_name, last_name, email) 
            VALUES (%s, %s, %s) 
            RETURNING reader_id
        """
        result = execute_query(query, (first_name, last_name, email), fetch=True)
        
        if result and isinstance(result, tuple) and len(result) > 0:
            return result[0]
        else:
            return None
    
    @staticmethod
    def update(reader_id, **kwargs):
        if not kwargs:
            return False
            
        allowed_fields = ['first_name', 'last_name', 'email']
        update_data = {k: v for k, v in kwargs.items() if k in allowed_fields}
        
        if not update_data:
            return False
            
        set_clause = ", ".join([f"{key} = %s" for key in update_data.keys()])
        values = list(update_data.values())
        values.append(reader_id)
        
        query = f"UPDATE readers SET {set_clause} WHERE reader_id = %s"
        execute_query(query, values)
        return True
    
    @staticmethod
    def delete(reader_id):
        query = "DELETE FROM readers WHERE reader_id = %s"
        execute_query(query, (reader_id,))
        return True
    
    @staticmethod
    def exists(reader_id):
        query = "SELECT reader_id FROM readers WHERE reader_id = %s"
        result = execute_query(query, (reader_id,), fetch=True)
        return bool(result)