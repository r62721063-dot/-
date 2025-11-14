document.addEventListener('DOMContentLoaded', function() {
    const diamondInput = document.getElementById('diamonds');
    const resultDisplay = document.getElementById('result');
    const calculateButton = document.getElementById('calculate');
    
    // Conversion rate
    const conversionRate = 6; // 1 real = 6 diamonds
    
    // Format currency
    function formatCurrency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    }
    
    // Calculate and update result
    function calculateResult() {
        const diamonds = parseFloat(diamondInput.value) || 0;
        const reais = diamonds / conversionRate;
        
        resultDisplay.textContent = formatCurrency(reais);
        resultDisplay.classList.add('result-update');
        
        setTimeout(() => {
            resultDisplay.classList.remove('result-update');
        }, 300);
    }
    
    // Validate input (only numbers)
    function validateInput(e) {
        if (e.target.value === '') return;
        
        if (isNaN(e.target.value) || e.target.value < 0) {
            e.target.value = e.target.value.slice(0, -1);
            return;
        }
        
        // Remove leading zeros
        if (e.target.value.length > 1 && e.target.value[0] === '0') {
            e.target.value = e.target.value.slice(1);
        }
    }
    
    // Event listeners
    diamondInput.addEventListener('input', function(e) {
        validateInput(e);
        calculateResult();
    });
    
    calculateButton.addEventListener('click', calculateResult);
    
    // Initial calculation
    calculateResult();
});