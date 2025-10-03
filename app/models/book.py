from app.models.database import execute_query

class Book:
    @staticmethod
    def get_all_with_authors_and_holders():
        query = """
            SELECT 
                b.book_id, 
                b.title, 
                b.publication_year, 
                CONCAT(a.first_name, ' ', a.last_name) as author_full_name,
                r.reader_id,
                CONCAT(r.first_name, ' ', r.last_name) as reader_full_name
            FROM books b 
            JOIN authors a ON b.author_id = a.author_id
            LEFT JOIN book_loans bl ON b.book_id = bl.book_id AND bl.return_date IS NULL
            LEFT JOIN readers r ON bl.reader_id = r.reader_id
            ORDER BY b.book_id
        """
        result = execute_query(query, fetch=True)
        return result or []
    
    @staticmethod
    def search_by_title(title_query):
        query = """
            SELECT 
                b.book_id, 
                b.title, 
                b.publication_year, 
                CONCAT(a.first_name, ' ', a.last_name) as author_full_name,
                r.reader_id,
                CONCAT(r.first_name, ' ', r.last_name) as reader_full_name
            FROM books b 
            JOIN authors a ON b.author_id = a.author_id
            LEFT JOIN book_loans bl ON b.book_id = bl.book_id AND bl.return_date IS NULL
            LEFT JOIN readers r ON bl.reader_id = r.reader_id
            WHERE LOWER(b.title) LIKE LOWER(%s)
            ORDER BY b.book_id
        """

        search_pattern = f"%{title_query}%"
        result = execute_query(query, (search_pattern,), fetch=True)
        return result or []
    
    @staticmethod
    def exists(book_id):
        query = "SELECT book_id FROM books WHERE book_id = %s"
        result = execute_query(query, (book_id,), fetch=True)
        return bool(result)