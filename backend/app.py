import os
from flask import Flask
from dotenv import load_dotenv
from flask_cors import CORS
from flask_swagger_ui import get_swaggerui_blueprint
from flask_migrate import Migrate 

load_dotenv()  # Load environment variables from .env file

from extensions import db

app = Flask(__name__)

# Cấu hình
CORS(app)
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

migrate = Migrate(app, db)

# Cấu hình Swagger UI
SWAGGER_URL = '/swagger'
API_URL = '/static/swagger.json'
swaggerui_blueprint = get_swaggerui_blueprint(SWAGGER_URL, API_URL, config={'app_name': "API Web App Tư vấn Pháp luật"})
app.register_blueprint(swaggerui_blueprint, url_prefix=SWAGGER_URL)


# Import các models để db.create_all() có thể nhận diện
import models 

# Import và đăng ký các Blueprint từ thư mục routes
from routes.news_routes import news_bp
from routes.user_routes import user_bp

app.register_blueprint(news_bp)
app.register_blueprint(user_bp)

if __name__ == '__main__':
    with app.app_context():
        db.create_all()  # Tạo các bảng trong cơ sở dữ liệu nếu chưa tồn tại
    app.run(debug=True)