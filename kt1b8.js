let importData = [
    { maHS: "ma2025003", hoTen: "Nguyễn Văn A", lopHoc: "10A1", diemTB: 8.7, hanhKiem: "Tốt" },
    { maHS: "ma2025002", hoTen: "Trần Thị Bích", lopHoc: "10A2", diemTB: 7.5, hanhKiem: "Khá" },
    { maHS: "ma2025004", hoTen: "Lê Văn Cường", lopHoc: "10A3", diemTB: 6.2, hanhKiem: "Trung bình" },
    { maHS: "ma2025006", hoTen: "Phạm Thị Dung", lopHoc: "10A1", diemTB: 9.1, hanhKiem: "Tốt" },
    { maHS: "ma2025007", hoTen: "Đỗ Minh Quân", lopHoc: "10A2", diemTB: 5.8, hanhKiem: "Yếu" }
]
const SchoolSystem = {
    danhSach: [],
    soLuongHocSinh: 0,
    khoiTao: function(data = []) {
        //luôn reset lại
        // this.danhSach = data;
        this.danhSach = [];
        this.soLuongHocSinh = 0;
        // for (let i of data) {
        //     this.danhSach.push(i);
        // }
        // this.soLuongHocSinh = data.length;
        // this.danhSach = data.map((item) => ({...item }));
        this.danhSach = data.map(item => ({...item }));
        this.soLuongHocSinh = this.danhSach.length;

    },

    themHocSinh: function(hocSinh = {}) {
        const currentYear = new Date().getFullYear();
        const ma = "ma" + currentYear + String(this.soLuongHocSinh + 1).padStart(3, "0");
        // this.danhSach.push({ maHS: ma, ...hocSinh });
        // const hocSinhMoi = [...this.danhSach, hocSinhMoi];
        const hocSinhMoi = {...hocSinh, maHS: ma };
        this.danhSach.push(hocSinhMoi);
        this.soLuongHocSinh++;
        // console.log("Đã thêm:", hocSinhMoi);
        return hocSinhMoi.maHS
            // console.log("Danh sách sau khi thêm:", this.danhSach);

    },

    timHocSinh: function(maHS) {
        if (!maHS || maHS.length < 9) return null;
        const hs = this.danhSach.find((item) => item.maHS === maHS);
        if (hs) {
            return hs
        } else {
            console.log("Không tìm thấy");
        }
    },

    capNhatThongTin: function(maHS, duLieuMoi = {}) {
        const chiMuc = this.danhSach.findIndex((item) => item.maHS === maHS);
        if (chiMuc === -1) return false;

        if ("maHS" in duLieuMoi) delete duLieuMoi.maHS;
        // const { maHS: _, ...thongTinMoi } = duLieuMoi;
        this.danhSach[chiMuc] = {...this.danhSach[chiMuc], ...duLieuMoi };
        return this.danhSach[chiMuc];
    },
    xoaHocSinh: function(maHS) {
        const chiMuc = this.danhSach.findIndex((item) => item.maHS === maHS);
        if (chiMuc === -1) return false;
        this.danhSach.splice(chiMuc, 1);
        this.soLuongHocSinh--;
        return true;
    },
    layDanhSachTheoLop: function(tenLop) {
        return this.danhSach.filter((hs) => hs.lopHoc === tenLop);
    },
    thongKeHocLuc: function() {
        const thongKe = {
            "Xuất sắc": 0,
            "Giỏi": 0,
            "Khá": 0,
            "Trung bình": 0,
            "Kém": 0
        };

        this.danhSach.forEach((hs) => {
            const d = hs.diemTB;

            if (d >= 9.0) {
                thongKe["Xuất sắc"]++;
            } else if (d >= 8.0 && d < 9.0) {
                thongKe["Giỏi"]++;
            } else if (d >= 6.5 && d < 8.0) {
                thongKe["Khá"]++;
            } else if (d >= 5.0 && d < 6.5) {
                thongKe["Trung bình"]++;
            } else {
                thongKe["Kém"]++;
            }
        });

        return thongKe;
    },

    sapXepTheoDiem: function(kieuSapXep = "tang") { //em gộp tăng giảm thành tăng luôn
        const copy = [...this.danhSach];
        return copy.sort((a, b) =>
            kieuSapXep === "tang" ? a.diemTB - b.diemTB : b.diemTB - a.diemTB
        );
    }
};
console.log("Danh sách khởi tạo ban đầu:");
SchoolSystem.khoiTao(importData);
for (let i of SchoolSystem.danhSach) {
    console.log(i);
}
console.log("");


console.log("Danh sách sau khi thêm:");
SchoolSystem.themHocSinh({ maHS: "ma2025001", hoTen: "Đỗ Minh Lương", lopHoc: "10A2", diemTB: 5.8, hanhKiem: "Yếu" });
for (let i of SchoolSystem.danhSach) {
    console.log(i);
}
console.log(SchoolSystem.danhSach);
console.log("");

console.log("Tìm học sinh:");
console.log(SchoolSystem.timHocSinh("ma2025001"));
console.log("");

console.log("Danh sách sau khi cập nhật:");
//nếu thầy ưa thì thầy mở lên chạy, console.log(SchoolSystem.capNhatThongTin("ma2025004", { hoTen: "Đỗ Minh Tài", lopHoc: "10A2", diemTB: 5.8, hanhKiem: "Yếu" }));
SchoolSystem.danhSach.map(({ maHS, ...hs }) => console.log(hs));
// console.log(SchoolSystem.danhSach);
console.log("");

console.log("Danh sách sau khi xoá:");
console.log(SchoolSystem.xoaHocSinh("ma2025001"));
console.log(SchoolSystem.danhSach);
console.log("");

console.log("Lấy danh sách theo lớp:")
console.log(SchoolSystem.layDanhSachTheoLop("10A2"));
console.log("");

console.log("Thống kê học lực");
console.log(SchoolSystem.thongKeHocLuc());
console.log("");

console.log("Sắp xếp theo điểm:");
console.log(SchoolSystem.sapXepTheoDiem("tang"));
console.log("");