

// Add Money section  

document.getElementById('add_money_btn').addEventListener(
    'click', function (e) {
        e.preventDefault();



        const bank = document.getElementById('bank').value
        const accountNumber = document.getElementById('account-number').value
        const addMoney = parseInt(document.getElementById('add-money').value)
        const pin = parseInt(document.getElementById('pin').value)

        const availabeleBalance1 = parseInt(document.getElementById('availabel-balance').innerText)


        // checking some condition

        if (accountNumber.length < 11 || accountNumber.length > 11) {
            alert("Wrong Accoont Number")
            return
        }

        const validePin1 = 1234

        if (pin !== validePin1) {
            alert("Wrong pin Number")
            return
        }

        const newBalance1 = addMoney + availabeleBalance1

        document.getElementById('availabel-balance').innerText = newBalance1


        const data = {
            name: 'Add Money',
            date: new Date().toLocaleTimeString(),

        }

        transactionData.push(data)
        //  console.log(transactionData)

    }
)



// withdraw section 

document.getElementById('withdraw_money_btn').addEventListener(
    'click', function (e) {
        e.preventDefault();

        const agentNumber = document.getElementById('agent-number').value
        const withdrawMoney = parseInt(document.getElementById('withdraw-money').value)
        const withdrawPin = parseInt(document.getElementById('withdraw-pin').value)
        const availabeleBalance2 = parseInt(document.getElementById('availabel-balance').innerText)

        if (agentNumber.length < 11 || agentNumber.length > 11) {
            alert("Wrong agent Number")
            return
        }

        const validePin2 = 4321

        if (withdrawPin !== validePin2) {
            alert("Wrong pin Number")
            return
        }
        const newBalance2 = availabeleBalance2 - withdrawMoney
        document.getElementById('availabel-balance').innerText = newBalance2


        const data = {
            name: 'Cash Out',
            date: new Date().toLocaleTimeString(),

        }

        transactionData.push(data)
        // console.log(transactionData)


    }
)


// transaction section 

const transactionData = []


document.getElementById('transaction-button').addEventListener(
    'click', function () {
        const transactionContainer = document.getElementById('transaction-container')
          transactionContainer.innerText = ''

        for (const tdata of transactionData) {


            const div = document.createElement('div')
            div.innerHTML = `

        <div class=" flex justify-between items-center p-[13px] rounded-[12px] mt-[15px] bg-white">

                    <div class="flex items-center">
                        <div class="  bg-[#f4f5f7] p-3 rounded-full">
                            <img class=" mx-auto " src="./assets/wallet1.png" alt="">
                        </div>

                        <div class="pl-[10px]">
                            <p class="text-[#080808b3] font-bold">${tdata.name}</p>
                            <p class="text-[#080808b3] text-[14px] ">${tdata.date}</p>
                        </div>
                    </div>

                    <div>
                        <i class="fa-solid fa-ellipsis-vertical"></i>
                    </div>

                </div>

        `

        transactionContainer.appendChild(div)

        }


    }
)






// toggle section 

function toggleParent(id) {
    const forms = document.getElementsByClassName('all-part')
    for (const form of forms) {
        form.style.display = 'none'

    }
    document.getElementById(id).style.display = 'block'
}

function toggleClick(id) {
    const allBox = document.getElementsByClassName('all-box')
    for (const box of allBox) {
        box.classList.remove('clicked-color')
    }
    const clickButton = document.getElementById(id)
    clickButton.classList.add('clicked-color')

}




const addButton = document.getElementById('add-button')
addButton.addEventListener(
    'click', function () {
        toggleParent("add-money-parent")
        toggleClick('add-button')


    }
)


const cashoutButton = document.getElementById('cashout-button')
cashoutButton.addEventListener(
    'click', function () {
        toggleParent("cash-out-parent")
        toggleClick('cashout-button')

    }
)


const transferButton = document.getElementById('transfer-button')

transferButton.addEventListener(
    'click', function () {
        toggleParent("transfer-parent")
        toggleClick('transfer-button')

    }
)

const transactionButton = document.getElementById('transaction-button')
transactionButton.addEventListener(
    'click', function () {
        toggleParent('transaction-parent')
        toggleClick('transaction-button')
    }
)