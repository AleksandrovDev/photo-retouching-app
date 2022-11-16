import before1 from './alexandrovakate-портрет-(1650).jpg';
import after1 from './alexandrovakate-После-(1650).jpg';
import after2 from './IMG_9518-1-До-(1650).jpg';
import before2 from './IMG_9518-1-После-(1650).jpg';

import before3 from '../before1.jpg';
import after3 from '../after1.jpg';

import before4 from '../before2.jpg';
import after4 from '../after2.jpg';

import before5 from '../DSC_3801-2.jpg До.jpg';
import after5 from '../DSC_3801-1 После.jpg';

import after6 from '../../IMG_9091.JPG'

import before7 from './DSC_3077-1 До.jpg';
import after7 from './DSC_3077-1-После.jpg';

import before8 from './IMG_0844-1-До.jpg';
import after8 from './IMG_0844-1-После.jpg';

import before9 from './IMG_9560-1-До.jpg';
import after9 from './IMG_9560-1-После.jpg';
import before10 from './Lers59881-Цветокор.jpg';
import after10 from './Lers59881-ЧБ-(1650).jpg';

export type Photo = {
  before: 'string';
  after: 'string';
}


export const allPhotos: Photo[] = [
  {
    before: before1,
    after: after1,
  },
  {
    before: before2,
    after: after2,
  },
  {
    after: after6,
    before: after6,
  },
  {
    before: before3,
    after: after3,
  },
  {
    before: before4,
    after: after4,
  },
  {
    before: before5,
    after: after5,
  },
  {
    before: before7,
    after: after7,
  },
  {
    before: before8,
    after: after8,
  },
  {
    before: before9,
    after: after9,
  },
  {
    before: before10,
    after: after10,
  },

]

export function randomizePhotos(photos, numberOfPhotos, idMultiplier) {
  const randomizedPhotos = [];
  for (let i = 0; i < numberOfPhotos; i++) {
    const randomIndex = Math.floor(Math.random() * (photos.length - 1));

    randomizedPhotos.push({...photos[randomIndex], id: (i + 1) * idMultiplier})
  }
  return randomizedPhotos
}



export function getCategories(quantity: number) {
  const categories = [];
  const AllGeneratedPhotos = [];
  for (let i = 0; i < quantity; i++) {
    const numberOfPhotos = Math.ceil(Math.random() * 10);
    const idMultiplier = Math.ceil(Math.random() * 100000);
    const randomPhotos = randomizePhotos(allPhotos, numberOfPhotos, idMultiplier);
    categories.push({
      name: `Category ${i + 1}`,
      photos: randomPhotos
    });
    AllGeneratedPhotos.push(...randomPhotos);
  }
  
  const categoryWithAllPhotos = {
    name: 'All photos',
    photos: AllGeneratedPhotos
  }
  console.log([...categories, categoryWithAllPhotos])
  return [...categories, categoryWithAllPhotos]
}
