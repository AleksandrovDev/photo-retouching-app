import React, { useEffect, useState } from 'react';
import Autocomplete from '../shared/Autocomplete';

export function CategoryTypeahead({ onChangeHandler, selectedOption }) {
	const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState({
    name: 'Selected',
    photos: [],
  });

	useEffect(() => {
		fetch('http://localhost:9000/categories')
			.then((data) => data.json())
			.then((categories) => {
        // const prefix = '/static/media/'; // 
        const categoryNames = categories.map((category) => category.name);
        setCategories(categoryNames);
        setSelectedCategory(categories[0])
      });
	}, []);



	return (
		<Autocomplete
			options={categories}
			selectedOption={selectedCategory.name}
			onChangeHandler={(e, value) => onChangeHandler(e, value, selectedCategory)}
		/>
	);
}
