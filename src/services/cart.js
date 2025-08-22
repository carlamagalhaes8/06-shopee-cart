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
async function removeItem(userCart, item){
    //1. encontrar o índice do item
    const indexFound = userCart.findIndex((p) => p.name === item.name); 
    console.log("item encontrado no index");
    console.log(indexFound);

    //2.caso não encontre o item
    if (indexFound === -1) {
        console.log("item não encontrado");
        return;
    }

    //3. item maior que 1 subtrair um item, item igual a 1, deletar o item
    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1; 
        return;
    }

    //4. item = 1 deletar o item 
    if (userCart[indexFound].quantity == 1) {
        userCart.splice(indexFound, 1);
        return;
    }

    // //transforma o índice visual do usuário, para o índice do back-end
    // const deleteIndex = index - 1;

    // //se é maior do que 0 e se é menor do que o tamanho do carrinho
    // if(index >= 0 && index < userCart.length){
    //     userCart.splice(deleteIndex, 1);
    // }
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