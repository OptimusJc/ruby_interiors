const useFetchProducts = async (req: string) => {
		const res = await fetch(
			`${process.env.NEXT_PUBLIC_BASE_URL}${req}`
		);
		const data = await res.json();

		return data;
};

export default useFetchProducts;