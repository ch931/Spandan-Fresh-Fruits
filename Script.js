function calculateTotal() {

    let subtotal = Number(document.getElementById("subtotal").innerText);

    let discount = Number(document.getElementById("discount").value);

    let packing = Number(document.getElementById("packing").value);

    let delivery = Number(document.getElementById("delivery").value);

    let gst = (subtotal - discount) * 0.05;

    document.getElementById("gstAmount").innerText = gst.toFixed(2);

    let total = subtotal - discount + gst + packing + delivery;

    document.getElementById("grandTotal").innerText = total.toFixed(2);

}

document.getElementById("discount").addEventListener("input", calculateTotal);
document.getElementById("packing").addEventListener("input", calculateTotal);
document.getElementById("delivery").addEventListener("input", calculateTotal);

console.log("Spandana Fresh Fruits Loaded Successfully");