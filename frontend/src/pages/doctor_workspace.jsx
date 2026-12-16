import {useState as use_state} from 'react';
import {use_catalog} from '../hooks/use_catalog.js';
import Request_state from '../components/request_state.jsx';
import Workspace_layout from '../components/workspace_layout.jsx';
import Doctor_calendar from '../components/doctor_calendar.jsx';
const links=[['/bac_si/lich_hen','Quản lý lịch hẹn'],['/bac_si/benh_nhan','Danh sách bệnh nhân']];
function complete_button({item,refresh}) {
    const [pending,set_pending]=use_state(false);const [error,set_error]=use_state('');
    if(!item.co_the_danh_dau_da_kham)return null;
    async function complete(){set_pending(true);set_error('');try{const response=await fetch(`/api/doctor/appointments/${item.lich_hen_id}/complete`,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:'{}'});if(!response.ok)throw new Error((await response.json()).message);refresh();}catch(failure){set_error(failure.message);}finally{set_pending(false);}}
    return <span className="status_action"><button className="soft_button compact_button" disabled={pending} onClick={complete}>{pending?'Đang cập nhật…':'Đánh dấu đã khám'}</button>{error&&<small className="form_error">{error}</small>}</span>;
}
const Complete_button=complete_button;
function doctor_content({path}) {
    const state=use_catalog('doctor/appointments');
    const [date,set_date]=use_state(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()));
    const patients=path==='/bac_si/benh_nhan';
    const items=state.data?.items||[];
    const format_time=(value)=>new Intl.DateTimeFormat('vi-VN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Ho_Chi_Minh'}).format(new Date(value));
    return <><h1>{patients?'Danh sách bệnh nhân':'Quản lý lịch hẹn'}</h1><Request_state {...state}/>{patients ? <div className="table_scroll"><table className="workspace_table"><thead><tr><th>Mã BN</th><th>Tên bệnh nhân</th><th>Tuổi</th><th>Thời gian hẹn</th><th>Nhập kết quả khám</th><th>Trạng thái</th></tr></thead><tbody>{items.map((item)=><tr key={item.lich_hen_id}><td>{item.benh_nhan_id}</td><td>{item.ho_ten}</td><td>{item.tuoi??'—'}</td><td>{item.bat_dau_luc.slice(0,10)} · {format_time(item.bat_dau_luc)}</td><td>{item.trang_thai==='Đã check in'?<a className="soft_button compact_button" href={`/bac_si/benh_nhan/${item.lich_hen_id}/ket_qua`}>Nhập kết quả</a>:item.trang_thai==='Đã khám'&&item.ket_qua?<a className="soft_button compact_button" href={`/bac_si/benh_nhan/${item.lich_hen_id}/ket_qua`}>Xem kết quả</a>:<span>—</span>}</td><td><span>{item.trang_thai}</span><Complete_button item={item} refresh={state.retry}/></td></tr>)}</tbody></table>{state.data&&items.length===0&&<p className="request_state">Chưa có bệnh nhân đặt lịch.</p>}</div> : <><label className="calendar_date">Tuần có ngày <input type="date" value={date} onChange={(e)=>set_date(e.target.value)}/></label><Doctor_calendar date={date} items={items}/></> }</>;
}
const Doctor_content=doctor_content;
export default function doctor_workspace({auth,path}) {
    return <Workspace_layout links={links} path={path}>{auth.loading?<p>Đang tải…</p>:!auth.account?<a href="/dang_nhap">Đăng nhập</a>:auth.account.vai_tro!=='BAC_SI'?<p>Bạn không có quyền truy cập trang bác sĩ.</p>:<Doctor_content path={path}/>}</Workspace_layout>;
}
