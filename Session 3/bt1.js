const borrowCount = +prompt("Hôm nay có bao nhiêu lượt mượn sách?");

for (let i = 1; i <= borrowCount; i++) {

    const namePeople = prompt("Nhập tên người mượn: ");
    const nameBook = prompt("Nhập tên sách: ");
    const day = +prompt("Số ngày mượn (từ 1 đến 30 ngày): ");

    if (day < 1 || day > 30) {
        console.log("Số ngày mượn không hợp lệ");
    } else if (day > 14) {
        console.log(`Lượt mượn thứ ${i}
            Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)`);
    } else {
        console.log(`Lượt mượn thứ ${i}
            Mượn thành công`);
    }
}

console.log(`Tổng số lượt mượn: ${borrowCount}`);

