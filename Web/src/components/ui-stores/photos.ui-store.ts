import { makeAutoObservable, toJS, when } from 'mobx';
import { UiStoreState } from '.';
import { Photo } from '../../business/photos/photo';
import { PhotosDataStore } from '../data-stores/photos.data-store';

export class PhotosUiStore {
	protected state: UiStoreState = UiStoreState.LOADING;

	protected selectedPhotoInternal: Photo;

	constructor(protected readonly photosDataStore: PhotosDataStore) {
		makeAutoObservable(this);
		when(
			() => photosDataStore.isReady,
			() => this.init()
		);
	}

	public async createPhoto(createCategoryDto) {
		const newCategory = await this.photosDataStore.createPhoto(
			createCategoryDto
		);
		this.fetch();

		return newCategory;
	}

	public async updatePhoto(updatePhotoDto, id) {
		await this.photosDataStore.updatePhoto(updatePhotoDto, id);
	}

	public async delete(id: string) {
		await this.photosDataStore.delete(id);
	}

	public init() {
		this.selectedPhotoInternal = this.photosDataStore.loadedData[0];
		this.state = UiStoreState.LOADED;
	}

	public async fetch() {
		await this.photosDataStore.init();
	}

	public get isReady() {
		return this.state === UiStoreState.LOADED && this.photosDataStore.isReady;
	}

	public get selectedPhoto() {
		return toJS(this.selectedPhotoInternal);
	}

	public get photos() {
		return this.photosDataStore.loadedData;
	}

  public set photos(photos: Photo[]) {
    this.photos = photos;
  }

	public get columns() {
		if (this.selectedPhoto) {
			const columnsList = Object.keys(this.selectedPhoto);

			return columnsList.map((column: string) => ({
				field: column,
				headerName: column,
				width: 100,
			}));
		}
		return [];
	}

  public updateOrder() {
    this.photosDataStore.updatePhotos(this.photos);
  }
}
