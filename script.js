// login button functionality

document.getElementById('log-btn').addEventListener(
    'click' , function(e){
        e.preventDefault();
       const mobileNumber = +8801752258854
        const pinNumber = 1234


        const mobileNumberValue = document.getElementById('mobile_number').value
        const mobileNumberValueConvert = parseInt(mobileNumberValue)
        const pinNumberValue = document.getElementById('pin_nuimber').value
        const pinNumberValueConvert = parseInt(pinNumberValue)
        // console.log(mobileNumberValueConvert, pinNumberValueConvert)


        if (mobileNumberValueConvert===mobileNumber && pinNumberValueConvert===pinNumber) {
            window.location.href = "./home_page.html"
        }
        else{
            alert("Unmached")       }
    }
)