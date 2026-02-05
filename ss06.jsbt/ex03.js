let n = prompt("Nhập số phần tử n:");
n = Number(n);

if (n < 0) {
    console.log("Số lượng phần tử không hợp lệ");
} else if (n === 0) {
    console.log("Mảng không có phần tử");
} else {
    let mang_so = [];
    let bien_dem = 0;

    for (let i = 0; i < n; i++) {
        let gia_tri = prompt("Nhập phần tử thứ " + (i + 1));
        mang_so.push(Number(gia_tri));
    }

    for (let j = 0; j < mang_so.length; j++) {
        if (mang_so[j] < 0) {
            bien_dem = bien_dem + 1;
        }
    }

    console.log(bien_dem);
}