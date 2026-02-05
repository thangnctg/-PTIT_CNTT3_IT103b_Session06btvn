let mang = [1, 5, 9, 2, 6, 10, 3, 8, 4, 7];

if (mang.length === 0) {
    console.log("Không có số lớn nhất");
} else {
    let so_lon_nhat = mang[0];
    let vi_tri = 0;

    for (let i = 1; i < mang.length; i++) {
        if (mang[i] > so_lon_nhat) {
            so_lon_nhat = mang[i];
            vi_tri = i;
        }
    }

    console.log("Số lớn nhất: " + so_lon_nhat);
    console.log("Vị trí: " + vi_tri);
}