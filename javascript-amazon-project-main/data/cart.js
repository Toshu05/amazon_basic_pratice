export const cart=[{
    productId:
    "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity: 2,
    },
    {
        productId:"15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity:1,

}];
export function addToCart(productName)
{
    let matching_item=null;
    cart.forEach((item)=>{
            if(productName===item.productName)
            {
                matching_item=item;
            }
        });
        if(matching_item)
        {
            matching_item.quantity+=1
        }
        else
        {
            cart.push({
                productName: productName,
                quantity: 1
            });
        }
}