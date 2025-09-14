# Import các route từ các file tương ứng
from .news_routes import news_bp
from .user_routes import user_bp

__all__ = ["news_bp", "user_bp"]