from flask import Flask

def create_app():
    app = Flask(__name__)
    
    from app.routes.books import books_bp
    from app.routes.readers import readers_bp
    from app.routes.loans import loans_bp
    
    app.register_blueprint(books_bp, url_prefix='/api')
    app.register_blueprint(readers_bp, url_prefix='/api')
    app.register_blueprint(loans_bp, url_prefix='/api')
    
    @app.route('/')
    def home():
        return {
            'message': 'Library API',
            'version': '1.0',
            'endpoints': {
                'books': '/api/books',
                'readers': '/api/readers',
                'loans': '/api/loans'
            }
        }
    
    return app