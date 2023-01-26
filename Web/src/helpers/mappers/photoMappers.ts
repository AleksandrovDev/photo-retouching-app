function photoRowsMapper(photo) {
	return {
		id: photo.id,
		name: photo.name,
		category: photo.category?.name,
		description: photo.description,
		linkBefore: photo.linkBefore,
		linkAfter: photo.linkAfter,
	};
}

function categoryRowsMapper(category) {
	return {
		id: category.id,
		name: category.name,
		key: category.id + category.name,
	};
}

export const mapper = {
	photo: photoRowsMapper,
	category: categoryRowsMapper,
};
