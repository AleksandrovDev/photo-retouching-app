import { Category } from "../../business/categories/category";
import { Photo } from "../../business/photos/photo";

function photoRowsMapper(photo: Photo) {
	return {
		id: photo.id,
		name: photo.name,
		model: photo.model,
		photographer: photo.photographer,
		category: photo.category?.name,
		description: photo.description,
		linkBefore: photo.linkBefore,
		linkAfter: photo.linkAfter,
	};
}

function categoryRowsMapper(category: Category) {
	return {
		id: category.id,
		name: category.name,
		key: category.id + category.name + Math.random(),
	};
}

export const mapper = {
	photo: photoRowsMapper,
	category: categoryRowsMapper,
};
