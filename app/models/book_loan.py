from app.models.database import execute_query

class BookLoan:   
    @staticmethod
    def create_by_reader_and_book(reader_id, book_id, loan_date=None):
        check_query = """
            SELECT loan_id FROM book_loans 
            WHERE reader_id = %s AND book_id = %s AND return_date IS NULL
        """
        existing_loan = execute_query(check_query, (reader_id, book_id), fetch=True)
        
        if existing_loan:
            raise Exception("This book is already loaned to this reader")
        
        if loan_date is None:
            query = """
                INSERT INTO book_loans (book_id, reader_id) 
                VALUES (%s, %s) 
                RETURNING loan_id
            """
            result = execute_query(query, (book_id, reader_id), fetch=True)
        else:
            query = """
                INSERT INTO book_loans (book_id, reader_id, loan_date) 
                VALUES (%s, %s, %s) 
                RETURNING loan_id
            """
            result = execute_query(query, (book_id, reader_id, loan_date), fetch=True)
        
        if result and isinstance(result, tuple) and len(result) > 0:
            return result[0]
        else:
            return None
    
    
    @staticmethod
    def delete_by_reader_and_book(reader_id, book_id):
        query = """
            DELETE FROM book_loans 
            WHERE reader_id = %s AND book_id = %s AND return_date IS NULL
        """
        execute_query(query, (reader_id, book_id))
        return True
    