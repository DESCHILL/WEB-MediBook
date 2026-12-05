import {auth_error} from './auth_service.js';
import {parse_resource_id} from './resource_id_service.js';
export function create_doctor_service(repository) {
    async function list(id) {return {items:await repository.list(id)};}
    async function save_result(account_id,id,body) {
        parse_resource_id(id);
        if (!body || typeof body.noi_dung!=='string' || Object.keys(body).some((key)=>key!=='noi_dung') || !body.noi_dung.trim() || body.noi_dung.trim().length>4000) throw auth_error(400,'INVALID_RESULT','Kết quả khám cần từ 1 đến 4000 ký tự.');
        try {await repository.save_result(account_id,id,body.noi_dung.trim());} catch(error) {
            if(error.number===51003) throw auth_error(404,'NOT_FOUND','Không tìm thấy lịch hẹn do bạn phụ trách.');
            if(error.number===51006) throw auth_error(409,'CANNOT_SAVE_RESULT','Lịch không còn đủ điều kiện cập nhật kết quả.');
            throw error;
        }
    }
    async function mark_completed(account_id,id) {
        parse_resource_id(id);
        try { await repository.mark_completed(account_id,id); } catch(error) {
            if(error.number===51003) throw auth_error(404,'NOT_FOUND','Không tìm thấy lịch hẹn do bạn phụ trách.');
            if(error.number===51006) throw auth_error(409,'CANNOT_COMPLETE','Chỉ được chuyển lịch từ Đã check in sang Đã khám.');
            throw error;
        }
    }
    return {list,save_result,mark_completed};
}
