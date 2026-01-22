function convertor() {
    const input = require("sync-input")

    const currencies = {
        EUR: 0.85,
        USD: 1,
        GBP: 0.75,
        JPY: 157.9,
    }

    console.log("Welcome to currency convertor\n")
    console.log("Available currencies:\n")
    console.log(`USD: ${currencies.USD}
JPY: ${currencies.JPY}
EUR: ${currencies.EUR}
GBP: ${currencies.GBP}\n`)

    console.log("What do you want to do?")
    console.log("1. Convert Currencies")
    console.log("2. Exit program\n")

    const choice = Number(input("Enter your choice: "))

    if (choice === 1) {
        const result = calculation(input, currencies)
        console.log(`Final amount is ${result}`)
    } else {
        console.log("\nGoodbye!")
        process.exit()
    }
}

function calculation(input, currencies) {
    const fromCurrency = input("From currency: ").toUpperCase()
    const toCurrency = input("To currency: ").toUpperCase()
    const amount = Number(input("Amount: "))

    const fromRate = currencies[fromCurrency]
    const toRate = currencies[toCurrency]

    return (toRate / fromRate) * amount
}

convertor()
