let n = prompt("Nhập số lượng phần tử n:");
n = Number(n);

if (n < 0) {
    console.log("Số lượng phần tử không được nhỏ hơn 0");
} else if (n === 0) {
    console.log("Mảng không có phần tử nào");
} else {
    let mang_so = [];
    for (let i = 0; i < n; i++) {
        let gia_tri = prompt("Nhập phần tử thứ " + (i + 1));
        mang_so.push(Number(gia_tri));
    }

    if (mang_so.length < 2) {
        console.log("Mảng phải có ít nhất 2 phần tử để tìm số lớn thứ hai");
    } else {
        let max_1 = -Infinity;
        let max_2 = -Infinity;

        for (let j = 0; j < mang_so.length; j++) {
            if (mang_so[j] > max_1) {
                max_2 = max_1;
                max_1 = mang_so[j];
            } else if (mang_so[j] > max_2 && mang_so[j] < max_1) {
                max_2 = mang_so[j];
            }
        }

        if (max_2 === -Infinity) {
            console.log("Không có số lớn thứ hai");
        } else {
            console.log(max_2);
        }
    }
}