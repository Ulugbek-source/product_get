'use-client'
import React from 'react'
import { ProductType } from '@/@types/ProductType'

const ProductCard = ({ item }: { item: ProductType }) => {
	return (
		<div
			key={item.id}
			className='border rounded-xl shadow-md p-4 bg-white hover:shadow-lg transition duration-200'
		>
			<h2 className='text-lg font-semibold mt-3'>{item.title}</h2>
			<p className='text-sm text-gray-600 line-clamp-2'>{item.description}</p>

			<div className='mt-3 flex justify-between items-center'>
				<span className='text-blue-600 font-bold text-lg'>${item.price}</span>
				<span className='text-yellow-500 font-medium'>⭐ {item.rating}</span>
			</div>

			<p className='text-xs text-gray-400 mt-1'>{item.brand}</p>
		</div>
	)
}

export default ProductCard
