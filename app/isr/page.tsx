import { ProductType } from '@/@types/ProductType'
import { ProductCard } from '@/components'

async function getProducts(): Promise<{ products: ProductType[] }> {
	const res = await fetch('https://dummyjson.com/products', {
		next: { revalidate: 60 },
	})
	return res.json()
}

export default async function ISRPage() {
	const data = await getProducts()

	return (
		<div className='p-8'>
			<h1 className='text-3xl font-bold mb-6 text-center'>ISR Products</h1>
			<div className='grid gap-6 grid-cols-1 lg:grid-cols-3'>
				{data.products.map(item => (
					<ProductCard key={item.id} item={item} />
				))}
			</div>
		</div>
	)
}
