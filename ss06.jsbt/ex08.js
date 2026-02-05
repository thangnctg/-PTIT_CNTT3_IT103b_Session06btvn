let n = prompt("Nhập vào n:");
n = Number(n);

if (n < 0) {
    console.log("Số lượng phần tử không được nhỏ hơn 0");
} else if (n === 0) {
    console.log("Không phải dãy số fibonacci");
} else {
    let day_so = [];
    for (let i = 0; i < n; i++) {
        let gia_tri = prompt("Nhập phần tử thứ " + (i + 1));
        day_so.push(Number(gia_tri));
    }

    let la_fibo = true;

    if (n >= 1 && day_so[0] !== 0) la_fibo = false;
    if (n >= 2 && day_so[1] !== 1) la_fibo = false;

    for (let j = 2; j < n; j++) {
        if (day_so[j] !== day_so[j - 1] + day_so[j - 2]) {
            la_fibo = false;
            break;
        }
    }

    if (la_fibo === true) {
        console.log("Là dãy số fibonacci");
    } else {
        console.log("Không phải dãy số fibonacci");
    }
}