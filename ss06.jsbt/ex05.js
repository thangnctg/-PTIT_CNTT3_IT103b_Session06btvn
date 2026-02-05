let n = prompt("Nhập vào n:");
n = Number(n);

if (n < 0) {
    console.log("Số lượng phần tử không được âm");
} else if (n === 0) {
    console.log("Mảng không có phần tử");
} else {
    let mang_ky_tu = [];
    let tong = 0;
    let co_so = false;

    for (let i = 0; i < n; i++) {
        let nhap = prompt("Nhập ký tự thứ " + (i + 1));
        mang_ky_tu.push(nhap);
    }

    for (let j = 0; j < mang_ky_tu.length; j++) {
        // Kiểm tra xem có phải ký tự số không
        if (mang_ky_tu[j] !== "" && !isNaN(mang_ky_tu[j])) {
            tong = tong + Number(mang_ky_tu[j]);
            co_so = true;
        }
    }

    if (co_so === false) {
        console.log("Không có phần tử nào là số");
    } else {
        console.log(tong);
    }
}