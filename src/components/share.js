const getAddToCartStoredItem = () => {
    const getAddToCartItem = localStorage.getItem('add-to-cart');
    if(getAddToCartItem){
        return JSON.parse(getAddToCartItem);
    }
    return [];

}
const setAdToCartItem = id => {
    const allItem = getAddToCartStoredItem();
    if(allItem.includes(id)){
        alert('This item already exists in array...!');
        return;

    }
    else{
         allItem.push(id);
        localStorage.setItem('add-to-cart', JSON.stringify(allItem));
    }
}

const remove = id => {
    const data = getAddToCartStoredItem();
    const remaining = data.filter(idx => idx !== id);
    localStorage.setItem('add-to-cart', JSON.stringify(remaining));
}
export{getAddToCartStoredItem, setAdToCartItem, remove}