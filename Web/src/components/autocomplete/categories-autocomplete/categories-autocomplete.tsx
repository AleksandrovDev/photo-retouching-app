import React from 'react';
import Autocomplete from '../../shared/Autocomplete';

export const CategoryAutocomplete = (props) => {
	console.log('categoryAutocomplete rendering');
	const [loading, setLoading] = React.useState(true);
	const [categories, setCategories] = React.useState([]);

	React.useEffect(() => {
		const fetchCategories = async () => {
			const resCategories = await fetch('http://localhost:9000/categories');
			const categories = await resCategories.json();

			setCategories(categories);
			setLoading(false);
		};
		fetchCategories().catch(console.error);
	}, []);

		return <Autocomplete
			options={categories}
			onChangeHandler={props.onChangeHandler}
      loading={loading}
		/>
};

export default React.memo(CategoryAutocomplete);
