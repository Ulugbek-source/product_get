import Link from 'next/link'

const Header = () => {
	return (
		<header className='py-[30px] px-[40px] bg-gray-100 flex gap-6'>
			<Link
				className='hover:scale-[1.2] duration-500 hover:text-rose-500'
				href={'/'}
			>
				HOME
			</Link>
			<Link
				className='hover:scale-[1.2] duration-500 hover:text-rose-500'
				href={'/ssr'}
			>
				SSR
			</Link>
			<Link
				className='hover:scale-[1.2] duration-500 hover:text-rose-500'
				href={'/csr'}
			>
				CSR
			</Link>
			<Link
				className='hover:scale-[1.2] duration-500 hover:text-rose-500'
				href={'/ssg'}
			>
				SSG
			</Link>
			<Link
				className='hover:scale-[1.2] duration-500 hover:text-rose-500'
				href={'/isr'}
			>
				ISR
			</Link>
		</header>
	)
}

export default Header
