export default async function getAllCategories (){

    let respones = await fetch( `https://ecommerce.routemisr.com/api/v1/categories`,)
    let {data}= await respones.json()
console.log(respones)

    return data
    
}