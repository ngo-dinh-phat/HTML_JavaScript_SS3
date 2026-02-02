const returnCount = +prompt("Hôm nay có bao nhiêu lượt trả sách?");

let lateCount = 0;

for (let i = 1; i <= returnCount; i++) {
    const namePeople = prompt("Nhập tên người trả:");
    const nameBook = prompt("Nhập tên sách:");

    let days;

    do {
        days = +prompt("Nhập số ngày đã mượn (số nguyên ≥ 1):");
    } while (days < 1);

    if (days <= 14) {
        console.log("Trả đúng hạn");
    } else if (days <= 21) {
        console.log("Trả muộn nhẹ");
        console.log("Phạt nhắc nhở");
        lateCount++;
    } else {
        console.log("Quá hạn nghiêm trọng");
        console.log("Cần ghi biên bản phạt");
        lateCount++;
    }
}


console.log(`Tổng số lượt trả sách: ${returnCount}`);
console.log(`Số lượt trả muộn: ${lateCount}`);