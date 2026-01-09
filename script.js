const productList = document.getElementById('product-list');
const paginationDiv = document.getElementById('pagination');
const searchInput = document.getElementById('search-input');
const productsPerPage = 5;
let allProducts = [];

const loadProducts = async () => {
    try {
         productList.innerHTML = '';
         paginationDiv.innerHTML = 'Loading products...';
        const response = await fetch('https://fakestoreapi.com/products'); // Example API
        allProducts = await response.json();
        renderPagination();
        renderProducts(1);
    } catch (error) {
        console.error('Error fetching products:', error);
    } 
};

const filterProducts = (query) => {
    const filtered = allProducts.filter(product => 
        product.title.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
    return filtered;
};

searchInput.addEventListener('input', (e) => {
    const query = e.target.value;
    const filteredProducts = filterProducts(query);
    productList.innerHTML = '';
    paginationDiv.innerHTML = '';
    renderfilteredPagination(filteredProducts);
    renderProducts(1, filteredProducts);
});  

const renderfilteredPagination = (products) => {
    paginationDiv.innerHTML = '';
    const totalPages = Math.ceil(products.length / productsPerPage);
    for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement('button');
        pageButton.className = 'page-button';
        pageButton.innerText = i;
        pageButton.addEventListener('click', () => renderProducts(i, products));
        paginationDiv.appendChild(pageButton);
    }
};



const renderProducts = (page, products = allProducts) => {
    productList.innerHTML = '';
    const start = (page - 1) * productsPerPage;
    const end = start + productsPerPage;
    const productsToDisplay = products.slice(start, end);
      productsToDisplay.forEach(product => {
         const productDiv = document.createElement('div');
         Object.assign(productDiv.style, {border: '1px solid #ccc',background : '#f9f9f9',margin: '10px',padding: '10px',borderRadius: '5px' });
         productDiv.className = 'product';
         productDiv.innerHTML = `
             <h3>${product.title}</h3>
               <p>${product.description}</p>
               <p>Price: $${product.price}</p>
         `;
         productList.appendChild(productDiv);
     });
};

const renderPagination = () => {
    paginationDiv.innerHTML = '';
    const totalPages = Math.ceil(allProducts.length / productsPerPage);
    for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement('button');
        pageButton.className = 'page-button';
        pageButton.innerText = i;
        pageButton.addEventListener('click', () => renderProducts(i));
        paginationDiv.appendChild(pageButton);
    }
};
loadProducts();

