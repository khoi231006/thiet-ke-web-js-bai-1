let tienVay = parseFloat(prompt("Nhập số tiền vay (triệu đồng):"));
let laiSuat = parseFloat(prompt("Nhập lãi suất hàng năm (%):"));
let soNam = parseFloat(prompt("Nhập số năm vay (n):"));

let tienLaiMotNam = tienVay * (laiSuat / 100);
let tongTienPhaiTra = tienVay + soNam * tienLaiMotNam;

alert("Số tiền phải trả sau " + soNam + " năm là: " + tongTienPhaiTra + " (triệu đồng)");
document.getElementById("ket-qua").innerText = `Sau ${soNam} năm, số tiền cả gốc lẫn lãi là: ${tongTienPhaiTra} (triệu đồng).`;
