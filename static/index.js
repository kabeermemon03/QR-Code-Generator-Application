let imgBox = document.querySelector(".QrCode")
let QrImg = document.querySelector("#QrImg")
let QrText = document.querySelector("#textInput")


function generateQr(){
    QrImg.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + QrText.value;
}