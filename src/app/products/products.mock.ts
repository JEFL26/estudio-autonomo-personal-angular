export const productsList: any = [
    {
        id: 1, name: 'Lavandina', price: 10, description: 'botella de un litro'
    },
    {
        id: 2, name: 'Detergente', price: 5, description: 'dura 120 lavados'
    },
    {
        id: 3, name: 'Limpia Vidrios', price: 7, description: 'vidrios tranparentes'
    },
    {
        id: 4, name: 'Quita Grasa', price: 11
    },
    {
        id: 5, name: 'Perfumina', price: 8, description: 'El olor a campo mas realista'
    },
]
export interface Product {
    id: number | string;
    name: string;
    price: number;
    description?: string;
}