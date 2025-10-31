var money = 0;
var clickPower = 1;
var autoClickers = 0;
var autoClickerCost = 10;
var clickPowerCost = 25;
var moneyDisplay = document.getElementById("money");
var clickButton = document.getElementById("clickButton");
var autoClickerButton = document.getElementById("autoClickerButton");
var autoClickersDisplay = document.getElementById("autoClickers");

// Function to update display
function updateDisplay() {
    moneyDisplay.textContent = money;
    autoClickersDisplay.textContent = autoClickers;
    autoClickerButton.textContent = 'Buy Auto Clicker';
    // Disable/Enable autoClickerButton based on money
    autoClickerButton.disabled = money < autoClickerCost;
    // Disable/Enable clickPowerButton based on money
    clickPowerButton.disabled = money < clickPowerCost;
};

// Clicker Button functionality
clickButton.addEventListener('click', () => {
    money++;
});

// Auto Clicker Buttton functionality
autoClickerButton.addEventListener('click', () => {
    if (money >= autoClickerCost) {
        money -= autoClickerCost;
        autoClickers++;
        autoClickerCost = Math.round(autoClickerCost * 1.5); // Increase cost
        updateDisplay();
    }
});

// Click Power functionality
clickPowerButton.addEventListener('click', () => {
    if (money >= clickPowerCost) {
        money -= clickPowerCost;
        clickPower = clickPower * 2;
        clickPowerCost = Math.round(clickPowerCost * 3);
        updateDisplay();
    }
});

//Game Loop Timer
setInterval(() => {
    money += autoClickers;
    updateDisplay();
}, 500) // Triggers every half second

//Initialize
updateDisplay();