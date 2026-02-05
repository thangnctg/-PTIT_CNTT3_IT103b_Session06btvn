let mang = [1, 22, 12, 8, 7, 9, 10, 5, 3, 15]; 
let ket_qua = "";
let dem = 0;

for (let i = 0; i < mang.length; i++) {
    if (mang[i] >= 10) {
        ket_qua = ket_qua + mang[i] + " ";
        dem = dem + 1;
    }
}

if (dem > 0) {
    console.log(ket_qua.trim());
} else {
    console.log("Không có số nào lớn hơn 10");
}