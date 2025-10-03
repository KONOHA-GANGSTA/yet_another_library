from flask import Blueprint, request, jsonify
from app.models.book import Book
from app.models.book_loan import BookLoan

books_bp = Blueprint('books', __name__)

@books_bp.route('/books', methods=['GET'])
def get_books():
    try:
        search_title = request.args.get('title', '').strip()
        
        if search_title:
            books_data = Book.search_by_title(search_title)
        else:
            books_data = Book.get_all_with_authors_and_holders()
        
        books = []
        
        if books_data:
            for row in books_data:
                current_holder = None
                if row[4]: 
                    current_holder = {
                        'id': row[4],
                        'full_name': row[5]
                    }
                
                books.append({
                    'id': row[0],
                    'title': row[1],
                    'publication_year': row[2],
                    'author_full_name': row[3],
                    'current_holder': current_holder
                })
        
        return jsonify({
            'books': books,
            'total': len(books),
            'search_term': search_title if search_title else None
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500