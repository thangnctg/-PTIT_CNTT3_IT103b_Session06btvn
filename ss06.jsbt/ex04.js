let n = prompt("Nhập số lượng ký tự n:");
n = Number(n);

if (n <= 0) {
    console.log("Không có ký tự số");
} else {
    let mang_ky_tu = [];
    let chuoi_so = "";

    for (let i = 0; i < n; i++) {
        let ky_tu = prompt("Nhập ký tự thứ " + (i + 1));
        mang_ky_tu.push(ky_tu);
    }

    for (let j = 0; j < mang_ky_tu.length; j++) {
        if (mang_ky_tu[j] >= '0' && mang_ky_tu[j] <= '9') {
            chuoi_so = chuoi_so + mang_ky_tu[j] + " ";
        }
    }

    if (chuoi_so === "") {
        console.log("Không có ký tự số");
    } else {
        console.log(chuoi_so.trim());
    }
}