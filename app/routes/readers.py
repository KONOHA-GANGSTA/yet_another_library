from flask import Blueprint, request, jsonify
from app.models.reader import Reader

readers_bp = Blueprint('readers', __name__)

@readers_bp.route('/readers', methods=['GET'])
def get_readers():
    try:
        search_last_name = request.args.get('last_name', '').strip()
        
        if search_last_name:
            readers_data = Reader.search_by_last_name(search_last_name)
        else:
            readers_data = Reader.get_all_with_active_books()
        
        readers_dict = {}
        
        if readers_data:
            for row in readers_data:
                reader_id = row[0]
                
                if reader_id not in readers_dict:
                    readers_dict[reader_id] = {
                        'id': reader_id,
                        'first_name': row[1],
                        'last_name': row[2],
                        'full_name': f"{row[1]} {row[2]}",
                        'email': row[3],
                        'registration_date': row[4].isoformat() if row[4] else None,
                        'books_on_loan': [],
                        'active_loans_count': 0
                    }
                
                if row[5]:
                    readers_dict[reader_id]['books_on_loan'].append(row[6])
                    readers_dict[reader_id]['active_loans_count'] = len(readers_dict[reader_id]['books_on_loan'])
        
        readers = list(readers_dict.values())
        
        return jsonify({
            'readers': readers,
            'total': len(readers),
            'search_term': search_last_name if search_last_name else None
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@readers_bp.route('/readers', methods=['POST'])
def create_reader():
    try:
        data = request.get_json()
        
        if not data or not all(k in data for k in ['first_name', 'last_name']):
            return jsonify({'error': 'Missing required fields: first_name, last_name'}), 400
        
        new_id = Reader.create(
            data['first_name'],
            data['last_name'],
            data.get('email')
        )
        
        if new_id:
            return jsonify({
                'id': new_id,
                'message': 'Reader created successfully'
            }), 201
        else:
            return jsonify({'error': 'Failed to create reader'}), 500
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@readers_bp.route('/readers', methods=['PUT'])
def update_reader():
    try:
        reader_id = request.args.get('id')
        
        if not reader_id:
            return jsonify({'error': 'Missing id parameter'}), 400
        
        try:
            reader_id = int(reader_id)
        except ValueError:
            return jsonify({'error': 'Invalid id format'}), 400
        
        if not Reader.exists(reader_id):
            return jsonify({'error': 'Reader not found'}), 404
        
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        allowed_fields = ['first_name', 'last_name', 'email']
        update_data = {k: v for k, v in data.items() if k in allowed_fields}
        
        if not update_data:
            return jsonify({'error': 'No valid fields to update'}), 400
        
        Reader.update(reader_id, **update_data)
        
        return jsonify({'message': 'Reader updated successfully'})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@readers_bp.route('/readers', methods=['DELETE'])
def delete_reader():
    try:
        reader_id = request.args.get('id')
        
        if not reader_id:
            return jsonify({'error': 'Missing id parameter'}), 400
        
        try:
            reader_id = int(reader_id)
        except ValueError:
            return jsonify({'error': 'Invalid id format'}), 400
        
        if not Reader.exists(reader_id):
            return jsonify({'error': 'Reader not found'}), 404
        
        Reader.delete(reader_id)
        
        return jsonify({'message': 'Reader deleted successfully'})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500