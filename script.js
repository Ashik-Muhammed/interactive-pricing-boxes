document.addEventListener('DOMContentLoaded', function() {
    // Pricing data
    const pricingData = {
        1: { price: 10.00, originalPrice: 24.00, discount: '10% Off', units: 1, label: 'Standard Price' },
        2: { price: 18.00, originalPrice: 24.00, discount: '20% Off', units: 2, label: '' },
        3: { price: 24.00, originalPrice: 34.00, discount: '30% Off', units: 3, label: '' }
    };

    let selectedOption = 2; // Default to 2 units (most popular)

    // Initialize
    function init() {
        setupEventListeners();
        selectOption(2); // Select the most popular option by default
    }

    function setupEventListeners() {
        // Add click event to all pricing boxes
        document.querySelectorAll('.pricing-box').forEach(box => {
            box.addEventListener('click', function(e) {
                // Don't trigger if clicking on a select element
                if (e.target.tagName === 'SELECT') {
                    e.stopPropagation();
                    return;
                }
                
                const option = parseInt(this.getAttribute('data-option'));
                selectOption(option);
            });
        });
        
        // Add to cart button
        document.getElementById('addToCartBtn').addEventListener('click', addToCart);
        
        // Handle select changes
        document.querySelectorAll('select').forEach(select => {
            select.addEventListener('change', function() {
                // Update any necessary data when select changes
                console.log('Selection changed:', this.id, this.value);
            });
        });
    }

    function selectOption(option) {
        if (selectedOption === option) return;
        
        // Update selected option
        selectedOption = option;
        
        // Update UI
        document.querySelectorAll('.pricing-box').forEach(box => {
            box.classList.remove('selected');
        });
        
        const selectedBox = document.querySelector(`.pricing-box[data-option="${option}"]`);
        selectedBox.classList.add('selected');
        
        // Update total
        updateTotal();
    }

    function updateTotal() {
        const price = pricingData[selectedOption].price;
        document.getElementById('totalPrice').textContent = `$${price.toFixed(2)} USD`;
    }

    function addToCart() {
        const data = pricingData[selectedOption];
        const selections = {
            option: selectedOption,
            price: data.price,
            units: data.units,
            items: []
        };
        
        // Get size and color selections if multi-unit
        if (selectedOption > 1) {
            const selectedBox = document.querySelector(`.pricing-box[data-option="${selectedOption}"]`);
            const sizeSelects = selectedBox.querySelectorAll('.size-select');
            const colorSelects = selectedBox.querySelectorAll('.color-select');
            
            for (let i = 0; i < data.units; i++) {
                selections.items.push({
                    size: sizeSelects[i]?.value || 'S',
                    color: colorSelects[i]?.value || 'Black'
                });
            }
        }
        
        console.log('Adding to cart:', selections);
        
        // Show success message
        alert(`Added ${selections.units} unit(s) to cart!\nTotal: $${selections.price.toFixed(2)} USD`);
    }

    // Initialize the component
    init();

    // Handle mobile view
    if (window.innerWidth < 640) {
        document.querySelectorAll('.pricing-box').forEach(box => {
            box.addEventListener('click', function() {
                setTimeout(() => {
                    this.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 100);
            });
        });
    }
});
