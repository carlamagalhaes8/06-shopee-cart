// quais ações meu carrinho pode fazer

//casos de uso
// -> adicionar item no carrinho
async function addItem(userCart, item){
    userCart.push(item);
}

// -> calcular o total
async function calculateTotal(userCart){
    console.log("\nShopee cart total is: ");
   const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
   console.log(`Total: ${result}`);
}

// -> deletar item do carrinho
async function deleteItem(userCart, name){
    const index = userCart.findIndex((item) => item.name === name);

    if (index !== -1) {
        userCart.splice(index, 1)
    }
}

// -> remover um item
async function removeItem(userCart, index){
    //transforma o índice visual do usuário, para o índice do back-end
    const deleteIndex = index - 1;

    //se é maior do que 0 e se é menor do que o tamanho do carrinho
    if(index >= 0 && index < userCart.length){
        userCart.splice(deleteIndex, 1);
    }
}

async function displayCart(userCart) {
    console.log("\nShopee cart list: ")
    userCart.forEach((item, index) => {
    console.log(`${index + 1}. ${item.name} - ${item.price} | ${item.quantity} | Subtotal: ${item.subtotal()}`)
    })
}

export {
    addItem,
    calculateTotal,
    deleteItem,
    removeItem,
    displayCart
}