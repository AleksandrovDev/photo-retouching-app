import { makeAutoObservable } from "mobx";
import { DataStoreState } from ".";
import { BaseApiStorage } from "../../api/base-api/base-api-storage";
import { Photo } from "../../business/photos/photo";

export class PhotosDataStore {
  protected state: DataStoreState = DataStoreState.LOADING;
	protected data: Photo[] = [];

  constructor(private readonly photosStorage: BaseApiStorage<Photo>){
    makeAutoObservable(this);
    this.init();
  }

  async init() {
    this.loadPhotos();
  }

  private async loadPhotos(): Promise<void> {
    try {
			this.data = await this.photosStorage.getAll();
			console.debug('categories loaded in dadastore')
			this.state = DataStoreState.LOADED;
		} catch (error) {
			console.error('Unexpected error occured while loading categories', error);
			this.state = DataStoreState.ERROR;

			throw error;
		}
	}

	public async delete(id: string) {
		return this.photosStorage.delete(id);
	}

  public async createPhoto(createCategoryDto) {
		return this.photosStorage.create(createCategoryDto);
	}

	public async updatePhoto(updatePhotoDto, id) {
		this.state = DataStoreState.LOADING;
		await this.photosStorage.update(updatePhotoDto, id);
		this.state = DataStoreState.LOADED;
	}

  get loadedData() {
		return this.data;
	}

  get isReady(): boolean {
		return this.state === DataStoreState.LOADED;
	}

	public updatePhotos(photos: Photo[]) {
		const photosWithCorrectCategoryFormat = photos.map((photo) => {return {...photo, categoryId: photo.category.id}})
		this.photosStorage.updateMany(photosWithCorrectCategoryFormat);
	}
}