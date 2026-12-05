import {useState as use_state} from 'react';
import {use_catalog} from '../hooks/use_catalog.js';
import Request_state from '../components/request_state.jsx';
import Workspace_layout from '../components/workspace_layout.jsx';

const links=[['/bac_si/lich_hen','Quản lý lịch hẹn'],['/bac_si/benh_nhan','Danh sách bệnh nhân']];

function doctor_result_form({item,state}) {
    const [content,set_content]=use_state(item.ket_qua||'');
    const [pending,set_pending]=use_state(false);
    const [error,set_error]=use_state('');
    const can_edit=item.trang_thai==='Đã check in';
    async function save_result(event) {
        event.preventDefault();set_pending(true);set_error('');
        try {
            const response=await fetch(`/api/doctor/appointments/${item.lich_hen_id}/result`,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({noi_dung:content})});
            if(!response.ok) throw new Error((await response.json()).message);
            state.retry();
        } catch(failure) {set_error(failure.message);} finally {set_pending(false);}
    }
    async function mark_completed() {
        set_pending(true);set_error('');
        try {
            const response=await fetch(`/api/doctor/appointments/${item.lich_hen_id}/complete`,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:'{}'});
            if(!response.ok) throw new Error((await response.json()).message);
            state.retry();
        } catch(failure) {set_error(failure.message);} finally {set_pending(false);}
    }
    return <form className="doctor_result_form" onSubmit={save_result}><p><strong>Trạng thái hiện tại:</strong> {item.trang_thai}</p><p className="form_hint">Nhập nội dung rồi bấm “Lưu kết quả khám”. Bạn có thể sửa nhiều lần trước khi bấm “Đánh dấu đã khám”.</p><label htmlFor="result_content">Nội dung kết quả khám</label><textarea id="result_content" value={content} maxLength={4000} required disabled={pending||!can_edit} onChange={(event)=>set_content(event.target.value)} placeholder="Nhập kết quả khám cho bệnh nhân..."/><div className="form_actions"><button className="primary_button" disabled={pending||!can_edit||!content.trim()}>{pending?'Đang lưu…':'Lưu kết quả khám'}</button>{item.co_the_danh_dau_da_kham&&<button type="button" className="soft_button" disabled={pending} onClick={mark_completed}>Đánh dấu đã khám</button>}{item.trang_thai==='Đã khám'&&item.ket_qua&&<span className="form_hint">Kết quả đã chốt và chỉ được xem.</span>}<a className="back_link" href="/bac_si/benh_nhan">Quay lại danh sách bệnh nhân</a></div>{error&&<p role="alert" className="form_error">{error}</p>}</form>;
}
const Doctor_result_form=doctor_result_form;

export default function doctor_result_page({auth,appointment_id}) {
    const state=use_catalog('doctor/appointments');
    const item=state.data?.items.find((appointment)=>appointment.lich_hen_id===appointment_id);
    return <Workspace_layout links={links} path="/bac_si/benh_nhan">{auth.loading||state.loading?<p>Đang tải…</p>:!auth.account?<a href="/dang_nhap">Đăng nhập</a>:auth.account.vai_tro!=='BAC_SI'?<p>Bạn không có quyền truy cập trang bác sĩ.</p>:<><h1>Nhập kết quả khám</h1><Request_state {...state}/>{item?.trang_thai==='Đã hủy'?<><p className="request_state">Lịch hẹn đã hủy, không thể nhập hoặc xem kết quả khám.</p><a className="back_link" href="/bac_si/benh_nhan">Quay lại danh sách bệnh nhân</a></>:item?<Doctor_result_form item={item} state={state}/>:state.data&&<p className="request_state">Không tìm thấy lịch hẹn hoặc lịch không thuộc bác sĩ này.</p>}</>}</Workspace_layout>;
}
