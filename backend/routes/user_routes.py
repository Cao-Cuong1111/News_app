# routes/users_route.py
from flask import Blueprint, request, jsonify
from models import db, User
import bcrypt

user_bp = Blueprint('user_bp', __name__, url_prefix='/api/users')

# Đăng ký người dùng mới
@user_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')
    if not username or not email or not password:
        return jsonify({'message': 'Username, email, and password không được để trống'}), 400
    VaiTro = data.get('VaiTro', 'user')
    if User.query.filter((User.username == username) | (User.email == email)).first():
        return jsonify({'message': 'Username hoặc email đã tồn tại'}), 400
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
    new_user = User(username=username, email=email, password_hash=hashed_password.decode('utf-8'), VaiTro=VaiTro)
    try:
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return jsonify({"message": "Tài khoản hoặc email đã tồn tại"}), 400

    return jsonify({"message": "Đăng ký thành công"}), 201

# Đăng nhập người dùng
@user_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    if not username or not password:
        return jsonify({'message': 'Username và password không được để trống'}), 400
    
    user = User.query.filter_by(username=username).first()
    
    if user and bcrypt.checkpw(password.encode('utf-8'), user.password_hash.encode('utf-8')):
       return jsonify({
            'message': 'Đăng nhập thành công',
            'user': user.to_dict(),
            'role': user.VaiTro  # Thêm vai trò của người dùng
        }), 200
    return jsonify({'message': 'Sai username hoặc password'}), 401

# CRUD người dùng (chỉ dành cho admin)
# Lấy tất cả người dùng
@user_bp.route('/', methods=['GET'])
def get_all_users():
    users = User.query.all()
    return jsonify([user.to_dict() for user in users]), 200

# Taọ người dùng mới
@user_bp.route('/adduser', methods=['POST'])
def add_user():
    data = request.get_json()
    if not data or not all(k in data for k in ('username', 'email', 'password')):
        return jsonify({'message': 'Username, email, and password không hợp lệ'}), 400 
    existing_user = User.query.filter((User.username == data['username']) | (User.email == data['email'])).first()
    if existing_user:
        return jsonify({'message': 'Username hoặc email đã tồn tại'}), 400
    hashed_password = bcrypt.hashpw(data['password'].encode('utf-8'), bcrypt.gensalt())
    new_user = User(
        username=data['username'],
        email=data['email'],
        password_hash=hashed_password.decode('utf-8'),
        VaiTro=data.get('VaiTro')
    )
    
    try: 
        db.session.add(new_user)
        db.session.commit()
        return jsonify({'message': 'Người dùng đã được thêm thành công!', 'user': new_user.to_dict()}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Lỗi khi thêm người dùng', 'error': str(e)}), 500
    
# Cập nhật người dùng
@user_bp.route('/<int:user_id>', methods=['PUT'])
def update_user(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({'message': 'Không tìm thấy người dùng'}), 404   
    data = request.get_json()
    if not data:
        return jsonify({'message': 'Dữ liệu không hợp lệ'}), 400
    
    if 'username' in data:
        if User.query.filter(User.username == data['username'], User.id != user_id).first():
            return jsonify({'message': 'Username đã tồn tại'}), 400
        user.username = data['username']
        
    if 'email' in data:
        if User.query.filter(User.email == data['email'], User.id != user_id).first():
            return jsonify({'message': 'Email đã tồn tại'}), 400
        user.email = data['email']
        
    if 'password' in data:
        hashed_password = bcrypt.hashpw(data['password'].encode('utf-8'), bcrypt.gensalt())
        user.password_hash = hashed_password.decode('utf-8')
        
    if 'VaiTro' in data:
        user.VaiTro = data['VaiTro']
    
    try:
        db.session.commit()
        return jsonify({'message': 'Người dùng đã được cập nhật thành công!', 'user': user.to_dict()}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Lỗi khi cập nhật người dùng', 'error': str(e)}), 500

# Xoá người dùng
@user_bp.route('/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({'message': 'Không tìm thấy người dùng'}), 404   
    try:
        db.session.delete(user)
        db.session.commit()
        return jsonify({'message': 'Người dùng đã được xoá thành công!'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Lỗi khi xoá người dùng', 'error': str(e)}), 500
    
# Lấy thông tin người dùng theo ID
@user_bp.route('/<int:user_id>', methods=['GET'])
def get_user_by_id(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({'message': 'Không tìm thấy người dùng'}), 404   
    return jsonify(user.to_dict()), 200
# Tìm kiếm người dùng theo username hoặc email
@user_bp.route('/search', methods=['GET'])
def search_users():
    keyword = request.args.get('q', '')
    if not keyword:
        return jsonify({'message': 'Vui lòng cung cấp từ khoá tìm kiếm'}), 400
    users = User.query.filter((User.username.ilike(f'%{keyword}%')) | (User.email.ilike(f'%{keyword}%'))).all()
    return jsonify([user.to_dict() for user in users]), 200
# Lọc người dùng theo VaiTro
@user_bp.route('/filter_by_role', methods=['GET'])
def filter_users_by_role():
    role = request.args.get('role', '')
    if not role:
        return jsonify({'message': 'Vui lòng cung cấp VaiTro để lọc'}), 400
    users = User.query.filter_by(VaiTro=role).all()
    return jsonify([user.to_dict() for user in users]), 200

# Đổi mật khẩu
@user_bp.route('/<int:user_id>/change_password', methods=['POST'])
def change_password(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({'message': 'Không tìm thấy người dùng'}), 404   
    data = request.get_json()
    old_password = data.get('old_password')
    new_password = data.get('new_password')
    if not old_password or not new_password:
        return jsonify({'message': 'Old password và new password không được để trống'}), 400
    if not bcrypt.checkpw(old_password.encode('utf-8'), user.password_hash.encode('utf-8')):
        return jsonify({'message': 'Old password không đúng'}), 400
    hashed_password = bcrypt.hashpw(new_password.encode('utf-8'), bcrypt.gensalt())
    user.password_hash = hashed_password.decode('utf-8')
    try:
        db.session.commit()
        return jsonify({'message': 'Mật khẩu đã được đổi thành công!'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Lỗi khi đổi mật khẩu', 'error': str(e)}), 500

# Quên mật khẩu (đặt lại mật khẩu)
@user_bp.route('/forgot_password', methods=['POST'])
def forgot_password():
    data = request.get_json()
    email = data.get('email')
    new_password = data.get('new_password')
    if not email or not new_password:
        return jsonify({'message': 'Email và new password không được để trống'}), 400
    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({'message': 'Không tìm thấy người dùng với email này'}), 404   
    hashed_password = bcrypt.hashpw(new_password.encode('utf-8'), bcrypt.gensalt())
    user.password_hash = hashed_password.decode('utf-8')
    try:
        db.session.commit()
        return jsonify({'message': 'Mật khẩu đã được đặt lại thành công!'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Lỗi khi đặt lại mật khẩu', 'error': str(e)}), 500
    