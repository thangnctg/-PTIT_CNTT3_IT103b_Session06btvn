let mang_bandau = ["JavaScript", 0, null, true, 7, " "];
let mang_moi = [];

for (let i = 0; i < mang_bandau.length; i++) {
    if (mang_bandau[i]) {
        mang_moi.push(mang_bandau[i]);
    }
}

console.log(mang_moi);