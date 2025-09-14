# routes/news_routes.py
from flask import Blueprint, request, jsonify
from models import db, News
from werkzeug.utils import secure_filename
import os
from sqlalchemy import desc, exc
from datetime import datetime

# Khởi tạo Blueprint cho news
news_bp = Blueprint('news_bp', __name__, url_prefix='/api/news')

# Cấu hình thư mục lưu trữ ảnh
UPLOAD_FOLDER = 'static/uploads/news_images'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER) 
    
#Lấy tất cả tin tức
@news_bp.route('/', methods=['GET'])
def get_all_news():
    news_list = News.query.order_by(desc(News.NgayDang)).all()
    return jsonify([news.to_dict() for news in news_list]), 200

# Lấy tin tức theo ID
@news_bp.route('/<int:news_id>', methods=['GET'])
def get_news_by_id(news_id):
    news = News.query.get(news_id)
    if news:
        return jsonify(news.to_dict()), 200
    return jsonify({'message': 'News not found'}), 404

# Tạo tin tức mới
@news_bp.route('/', methods=['POST'])
def add_news():
    tieu_de = request.form.get('TieuDe')
    noi_dung_html = request.form.get('NoiDung')
    hinh_anh = request.files.get('HinhAnh')
    image_url = None

    if hinh_anh:
        filename = secure_filename(hinh_anh.filename)
        image_path = os.path.join(UPLOAD_FOLDER, filename)
        hinh_anh.save(image_path)
        image_url = f'/static/uploads/news_images/{filename}'

    if not tieu_de or not noi_dung_html:
        return jsonify({'message': 'TieuDe and NoiDung are required'}), 400

    new_news = News(TieuDe=tieu_de, NoiDung=noi_dung_html, HinhAnh=image_url)
    db.session.add(new_news)

    try:
        db.session.commit()
        return jsonify({'message': 'Tin tức đã được thêm thành công!', 'news': new_news.to_dict()}), 201
    except exc.SQLAlchemyError as e:
        db.session.rollback()
        return jsonify({'message': 'Lỗi khi thêm tin tức', 'error': str(e)}), 500

#Cập nhật tin tức
@news_bp.route('/<int:news_id>', methods=['PUT'])
def update_news(news_id):
    news = News.query.get(news_id)
    if not news:
        return jsonify({'message': 'Không tìm thấy tin tức'}), 404   
    
    tieu_de = request.form.get('TieuDe')
    noi_dung = request.form.get('NoiDung')
    hinh_anh = request.files.get('HinhAnh')
    
    if hinh_anh:
        
        if news.HinhAnh:
            old_file_path = os.path.join(UPLOAD_FOLDER, os.path.basename(news.HinhAnh))
            if os.path.exists(old_file_path):
                os.remove(old_file_path)
            
        # Lưu ảnh mới
        filename = secure_filename(hinh_anh.filename)
        image_path = os.path.join(UPLOAD_FOLDER, filename)
        hinh_anh.save(image_path)
        news.HinhAnh = f'/static/uploads/news_images/{filename}'
        
    news.TieuDe = tieu_de
    news.NoiDung = noi_dung
    
    try:
        db.session.commit()
        return jsonify({'message': 'Tin tức đã được cập nhật thành công!', 'news': news.to_dict()}), 200
    except exc.SQLAlchemyError as e:
            db.session.rollback()
            return jsonify({'message': 'Lỗi khi cập nhật tin tức', 'error': str(e)}), 500
#Xoá tin tức
@news_bp.route('/<int:news_id>', methods=['DELETE'])
def delete_news(news_id):
    news = News.query.get(news_id)
    if not news:
        return jsonify({'message': 'Không tìm thấy tin tức'}), 404   
    
    try:
        db.session.delete(news)
        db.session.commit()
        return jsonify({'message': 'Tin tức đã được xoá thành công!'}), 200
    except exc.SQLAlchemyError as e:
            db.session.rollback()
            return jsonify({'message': 'Lỗi khi xoá tin tức', 'error': str(e)}), 500

#Tăng lượt xem
@news_bp.route('/<int:news_id>/increment_view', methods=['POST'])
def increment_view(news_id):
    news = News.query.get(news_id)
    if not news:
        return jsonify({'message': 'Không tìm thấy tin tức'}), 404   
    
    news.LuotXem += 1
    
    try:
        db.session.commit()
        return jsonify({'message': 'Lượt xem đã được tăng!', 'LuotXem': news.LuotXem}), 200
    except exc.SQLAlchemyError as e:
            db.session.rollback()
            return jsonify({'message': 'Lỗi khi tăng lượt xem', 'error': str(e)}), 500

#Tìm kiếm tin tức theo từ khoá
@news_bp.route('/search', methods=['GET'])
def search_news():
    keyword = request.args.get('q', '')
    if not keyword:
        return jsonify({'message': 'Vui lòng cung cấp từ khoá tìm kiếm'}), 400
    
    news_list = News.query.filter(News.TieuDe.ilike(f'%{keyword}%')).order_by(desc(News.NgayDang)).all()
    return jsonify([news.to_dict() for news in news_list]), 200

#Lọc tin tức theo ngày đăng
@news_bp.route('/filter_by_date', methods=['GET'])
def filter_news_by_date():
    start_date = request.args.get('start_date')
    end_date = request.args.get('end_date')
    
    if not start_date or not end_date:
        return jsonify({'message': 'Vui lòng cung cấp khoảng thời gian'}), 400
    
    try:
        start = datetime.strptime(start_date, '%Y-%m-%d')
        end = datetime.strptime(end_date, '%Y-%m-%d')
    except ValueError:
        return jsonify({'message': 'Định dạng ngày không hợp lệ. Vui lòng sử dụng YYYY-MM-DD'}), 400
    
    news_list = News.query.filter(News.NgayDang.between(start, end)).order_by(desc(News.NgayDang)).all()
    return jsonify([news.to_dict() for news in news_list]), 200
