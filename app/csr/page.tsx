'use client'
import React, { useEffect, useState } from 'react'
import { ProductType } from '@/@types/ProductType'
import { ProductCard } from '@/components'

export default function CSRPage() {
	const [products, setProducts] = useState<ProductType[]>([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		fetch('https://dummyjson.com/products')
			.then(res => res.json())
			.then(data => {
				setProducts(data.products)
				setLoading(false)
			})
	}, [])

	if (loading) {
		return (
			<div className='flex justify-center items-center h-64'>
				<p className='text-lg text-gray-500 animate-pulse'>
					Loading products...
				</p>
			</div>
		)
	}

	return (
		<div className='p-8'>
			<h1 className='text-3xl font-bold mb-6 text-center'>CSR Products</h1>
			<div className='grid gap-6 grid-cols-1 lg:grid-cols-3'>
				{products.map(item => (
					<ProductCard key={item.id} item={item} />
				))}
			</div>
		</div>
	)
}
