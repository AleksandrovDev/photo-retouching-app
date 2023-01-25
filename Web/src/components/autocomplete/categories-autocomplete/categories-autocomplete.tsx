import React from 'react';
import Autocomplete from '../../shared/Autocomplete';
import { AdminUiStores, AdminUiStoresContext } from '../../ui-stores/admin.ui-store';

export interface CategoryAutocompleteProps {
	onChangeHandler: (e, value) => void;
	setDefaultValue: boolean,
}

export const CategoryAutocomplete = (props) => {
	const { setDefaultValue, onChangeHandler } = props;

	console.log('categoryAutocomplete rendering');
	const [loading, setLoading] = React.useState(true);
	const [categories, setCategories] = React.useState([]);

	// const { categoriesUiStore } = React.useContext(AdminUiStoresContext);
	// console.log(categoriesUiStore, 'asdasd')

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
			onChangeHandler={onChangeHandler}
      loading={loading}
			label={'Categories'}
			// selectedValue={}
		/>
};

export default React.memo(CategoryAutocomplete);
