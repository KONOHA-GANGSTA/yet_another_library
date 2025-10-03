from flask import Blueprint, request, jsonify
from app.models.book_loan import BookLoan
from app.models.reader import Reader
from app.models.book import Book

loans_bp = Blueprint('loans', __name__)


@loans_bp.route('/loans', methods=['POST'])
def create_loan():
    try:
        data = request.get_json()
        
        if not data or not all(k in data for k in ['reader_id', 'book_id']):
            return jsonify({'error': 'Missing required fields: reader_id, book_id'}), 400
        
        from app.models.reader import Reader
        from app.models.book import Book
        
        reader_id = data['reader_id']
        book_id = data['book_id']
        
        if not Reader.exists(reader_id):
            return jsonify({'error': 'Reader not found'}), 404
        
        if not Book.exists(book_id):
            return jsonify({'error': 'Book not found'}), 404
        
        loan_date = data.get('loan_date')
        
        new_loan_id = BookLoan.create_by_reader_and_book(reader_id, book_id, loan_date)
        
        if new_loan_id:
            return jsonify({
                'id': new_loan_id,
                'message': 'Book loan created successfully',
                'reader_id': reader_id,
                'book_id': book_id
            }), 201
        else:
            return jsonify({'error': 'Failed to create book loan'}), 500
    
    except Exception as e:
        error_message = str(e)
        if "already loaned" in error_message.lower():
            return jsonify({'error': 'This book is already loaned to this reader'}), 409
        return jsonify({'error': error_message}), 500


@loans_bp.route('/loans', methods=['DELETE'])
def delete_loan():
    try:
        reader_id = request.args.get('reader_id')
        book_id = request.args.get('book_id')
        
        if not reader_id or not book_id:
            return jsonify({'error': 'Missing reader_id or book_id parameters'}), 400
        
        try:
            reader_id = int(reader_id)
            book_id = int(book_id)
        except ValueError:
            return jsonify({'error': 'Invalid reader_id or book_id format'}), 400
        
        from app.models.reader import Reader
        from app.models.book import Book
        
        if not Reader.exists(reader_id):
            return jsonify({'error': 'Reader not found'}), 404
        
        if not Book.exists(book_id):
            return jsonify({'error': 'Book not found'}), 404
        
        BookLoan.delete_by_reader_and_book(reader_id, book_id)
        
        return jsonify({'message': 'Book loan deleted successfully'})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500