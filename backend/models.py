from extensions import db
from sqlalchemy import func
from datetime import datetime 

class News(db.Model):
    __tablename__ = 'news'

    id = db.Column(db.Integer, primary_key=True)
    TieuDe = db.Column(db.String(255), nullable=False)
    NoiDung = db.Column(db.Text, nullable=False)
    HinhAnh = db.Column(db.String(255))
    NgayDang = db.Column(db.DateTime, default=datetime.utcnow)
    LuotXem = db.Column(db.Integer, default=0)
    def to_dict(self):
        return {
            'id': self.id,
            'TieuDe': self.TieuDe,
            'NoiDung': self.NoiDung,
            'HinhAnh': self.HinhAnh,  # Bao gồm trường mới
            'NgayDang': self.NgayDang.isoformat() if self.NgayDang else None,
            'LuotXem': self.LuotXem
        }
        
class User(db.Model):
    __tablename__ = 'users'

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    VaiTro = db.Column(db.String(50), nullable=False, default='user')  # Vai trò người dùng

    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,  
            "VaiTro": self.VaiTro
        }
    
    

   