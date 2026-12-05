export function create_schedule_controller(service) {
    async function list(request,response) { response.json(await service.list(request.params.doctor_id)); }
    async function list_day(request,response) { response.json(await service.list_day(request.params.doctor_id,request.query.ngay)); }
    async function create(request,response) { response.status(201).json(await service.create(request.params.doctor_id,request.body)); }
    async function generate(request,response) { response.json(await service.generate(request.params.doctor_id,request.body)); }
    async function delete_day(request,response) { response.json(await service.delete_day(request.params.doctor_id,request.auth.account.tai_khoan_id,request.body)); }
    return { list, list_day, create, generate, delete_day };
}
