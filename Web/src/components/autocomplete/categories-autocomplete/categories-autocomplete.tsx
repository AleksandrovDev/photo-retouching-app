import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { Category } from '../../../business/categories/category';
import Autocomplete from '../../shared/autocomplete';
import { $api } from '../../../api/axios';

export interface CategoryAutocompleteProps {
	onChangeHandler: (e, value) => void;
	initialValue?: Category;
}

export const CategoryAutocomplete = React.memo(
	(props: CategoryAutocompleteProps) => {
		console.debug('categoryAutocomplete rendering');
		const { onChangeHandler, initialValue } = props;

		const { isLoading, error, data } = useQuery({
			queryKey: ['categories'],
			queryFn: () => {
				console.debug('Fetched categories');
				return $api.get(`categories?`).then(({ data }) => data);
			},
			staleTime: 10 * (60 * 1000), // 10 mins
			cacheTime: 15 * (60 * 1000), // 15 mins
		});

		return (
			<Autocomplete
				options={data}
				onChangeHandler={onChangeHandler}
				loading={isLoading}
				label={'Categories'}
				// selectedValue={initialValue}
			/>
		);
	}
);
