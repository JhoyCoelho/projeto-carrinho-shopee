//casos de uso de item

//criar item com total certo
async function createItem (name, price, quantity) {
    return {
        name,
        price,
        quantity,
        subtotal: () => price * quantity,
    };
};

export default createItem;