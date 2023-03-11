import React from 'react';
import { Category } from '../../../business/categories/category';
import { API_URL } from '../../../constants';
import Autocomplete from '../../shared/Autocomplete';

export interface CategoryAutocompleteProps {
	onChangeHandler: (e, value) => void;
	initialValue: Category;
}

export const CategoryAutocomplete = (props: CategoryAutocompleteProps) => {
	console.debug(props);
	const { onChangeHandler, initialValue } = props;

	console.debug('categoryAutocomplete rendering');
	const [loading, setLoading] = React.useState(true);
	const [categories, setCategories] = React.useState([]);
	
	// TODO: Replace with react query
	
	React.useEffect(() => {
		const fetchCategories = async () => {
			const resCategories = await fetch(`${API_URL}/categories`);
			const categories = await resCategories.json();

			setCategories(categories);
			setLoading(false);
		};
		fetchCategories().catch(console.error);
	}, []);

	return (
		<Autocomplete
			options={categories}
			onChangeHandler={onChangeHandler}
			loading={loading}
			label={'Categories'}
			selectedValue={initialValue}
		/>
	);
};

export default React.memo(CategoryAutocomplete);
